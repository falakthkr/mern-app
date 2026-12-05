import express from "express";
import { config } from "dotenv";
config();

import { body, validationResult } from "express-validator";

import User from "../models/User.js";

// const express = require('express');
// const jwt = require('jsonwebtoken');
// const { body, validationResult } = require('express-validator');
// const User = require('../models/User');
// const { authenticateToken } = require('../middleware/auth');
import { authenticateToken } from "../middleware/auth.js";
import validationRegisterBody from "../utils/validationRegisterBody.js";
import registerRetreiveErrorClaims from "../middleware/Auth/Register/registerRetreiveErrorClaims.js";
import CheckUserIsExists from "../middleware/Auth/checkUserIsExists.js";
import isGuest from "../middleware/Auth/isGuest.js";
import reg_user from "../middleware/Auth/Register/reg_user.js";
import {
  RegisterController,
  resendOtp,
} from "../controllers/auth.controller.js";
import { isValideOtp } from "../middleware/Auth/isValideOTP.js";
import generateToken from "../utils/generateToken.js";
import { loginLimiter, registerLimiter, verifyOtpLimiter } from "../middleware/rateLimits.js";

const authRoutes = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
authRoutes.post(
  "/register",

  isGuest,
  registerLimiter,
  validationRegisterBody,
  registerRetreiveErrorClaims,
  CheckUserIsExists,
  reg_user,
  RegisterController,
);

// @route POST /api/auth/verify-otp
// @desc Verify OTP for user registration
// @access Public
authRoutes.post(
  "/verify-otp",

  isGuest,
  verifyOtpLimiter,
  isValideOtp,
);

// @route   POST /api/auth/resend-otp
// @desc    Resend OTP for user registration
// @access  Public
authRoutes.post(
  "/resend-otp",
  //  isGuest,
  resendOtp,
  verifyOtpLimiter,
);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
authRoutes.post(
  "/login",
  isGuest,
  loginLimiter,
  [
    body("email")
      .isEmail()
      .normalizeEmail()
      .withMessage("Please provide a valid email"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { email, password } = req.body;

      // Find user
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Check if user is active
      if (!user.isActive) {
        return res.status(401).json({ message: "Account is deactivated" });
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Generate token
      const token = generateToken(user._id);

      res.cookie("accessToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000, // 1 day
        path: "/",
      });

      return res.status(200).json({
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
);

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
authRoutes.get("/me", authenticateToken, async (req, res) => {
  try {
    res.json({
      user: {
        id: req.user._id,
        email: req.user.email,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        role: req.user.role,
      },
    });
  } catch (error) {
    console.error("Profile fetch error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

//logout route
authRoutes.post("/logout", authenticateToken, async (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// module.exports = router;
export default authRoutes;
