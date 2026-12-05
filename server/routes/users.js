import express from "express";
import User from "../models/User.js";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";


// const express = require('express');
// const User = require('../models/User');
// const { authenticateToken, requireAdmin } = require('../middleware/auth');

const usersRoutes = express.Router();
  
// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Private/Admin
usersRoutes.get("/", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password") 
      .sort({ createdAt: -1 });

    res.json({
      users,
      count: users.length,
    });
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/users/:id/role
// @desc    Update user role (admin only)
// @access  Private/Admin
usersRoutes.put(
  "/:id/role",
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const { role } = req.body;
      const { id } = req.params;

      if (!["user", "admin"].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      const user = await User.findByIdAndUpdate(
        id,
        { role },
        { new: true, runValidators: true },
      ).select("-password");

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({
        message: "User role updated successfully",
        user,
      });
    } catch (error) {
      console.error("Update user role error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
);

// @route   PUT /api/users/:id/status
// @desc    Toggle user active status (admin only)
// @access  Private/Admin
usersRoutes.put(
  "/:id/status",
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const { id } = req.params;

      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Prevent admin from deactivating themselves
      if (user._id.toString() === req.user._id.toString()) {
        return res
          .status(400)
          .json({ message: "Cannot deactivate your own account" });
      }

      user.isActive = !user.isActive;
      await user.save();

      res.json({
        message: `User ${user.isActive ? "activated" : "deactivated"} successfully`,
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          isActive: user.isActive,
        },
      });
    } catch (error) {
      console.error("Toggle user status error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
);

// module.exports = router; 

export default usersRoutes;