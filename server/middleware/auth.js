import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { config } from "dotenv";
config();

// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// Middleware to verify JWT token
async function authenticateToken(req, res, next) {
  // const token = req.cookies?.accessToken;

  // if (!token) {
  //   return res.status(401).json({ message: "Not authenticated" });
  // }

  // try {
  //   req.user = jwt.verify(token, process.env.JWT_SECRET);
  //   return next();
  // }
   try {
    const token = req.cookies?.accessToken;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.userId)
      .select("_id email role firstName lastName isActive isVerified");

    if (!user || !user.isActive) {
      return res.status(401).json({ message: "Invalid session" });
    }

    req.user = user;
    next();
  }
   catch {
    return res.status(401).json({ message: "Invalid or expired session" });
  }
}

// const authenticateToken = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
//     const token = authHeader && authHeader.split(' ')[1].trim(); // Bearer TOKEN

//     if (!token) {
//       return res.status(401).json({ message: 'Access token required' });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const user = await User.findById(decoded.userId).select('-password');

//     if (!user || !user.isActive) {
//       return res.status(401).json({ message: 'Invalid or inactive user' });
//     }

//     req.user = user;
//     next();
//   } catch (error) {
//     if (error.name === 'JsonWebTokenError') {
//       return res.status(401).json({ message: 'Invalid token' });
//     }
//     if (error.name === 'TokenExpiredError') {
//       return res.status(401).json({ message: 'Token expired' });
//     }
//     res.status(500).json({ message: 'Authentication error' });
//   }
// };

// Middleware to check if user has required role
const requireRole = (roles) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Insufficient permissions",
      });
    }

    next();
  };
};

// Middleware to check if user is admin
const requireAdmin = requireRole(["admin"]);

// Middleware to check if user is admin or regular user
const requireAuth = requireRole(["user", "admin"]);

// module.exports = {
//   authenticateToken,
//   requireRole,
//   requireAdmin,
//   requireAuth
// };

export { authenticateToken, requireRole, requireAdmin, requireAuth };
