import express from "express";
import { authenticateToken, requireAuth } from "../middleware/auth.js";

// const express = require('express');
// const { authenticateToken, requireAuth } = require('../middleware/auth');

const dataRoutes = express.Router();

// Dummy data for demonstration
const dummyData = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    department: 'Engineering',
    position: 'Senior Developer',
    salary: 85000,
    startDate: '2022-01-15',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    salary: 75000,
    startDate: '2021-08-22',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    department: 'Sales',
    position: 'Sales Representative',
    salary: 65000,
    startDate: '2023-03-10',
    status: 'Active'
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    department: 'HR',
    position: 'HR Specialist',
    salary: 60000,
    startDate: '2022-11-05',
    status: 'Inactive'
  },
  {
    id: 5,
    name: 'David Brown',
    email: 'david.brown@example.com',
    department: 'Engineering',
    position: 'Frontend Developer',
    salary: 70000,
    startDate: '2023-01-20',
    status: 'Active'
  },
  {
    id: 6,
    name: 'Lisa Davis',
    email: 'lisa.davis@example.com',
    department: 'Finance',
    position: 'Financial Analyst',
    salary: 72000,
    startDate: '2021-12-01',
    status: 'Active'
  },
  {
    id: 7,
    name: 'Tom Anderson',
    email: 'tom.anderson@example.com',
    department: 'Engineering',
    position: 'DevOps Engineer',
    salary: 90000,
    startDate: '2022-06-15',
    status: 'Active'
  },
  {
    id: 8,
    name: 'Emily Taylor',
    email: 'emily.taylor@example.com',
    department: 'Design',
    position: 'UI/UX Designer',
    salary: 68000,
    startDate: '2023-02-28',
    status: 'Active'
  }
];

// @route   GET /api/data/employees
// @desc    Get employee data (authenticated users)
// @access  Private
dataRoutes.get(
  "/employees",
  authenticateToken,
  requireAuth,
  async (req, res) => {
    try {
      const {
        page = 1,
        limit = 10,
        search = "",
        department = "",
        status = "",
      } = req.query;

      let filteredData = [...dummyData];

      // Apply search filter
      if (search) {
        filteredData = filteredData.filter(
          (item) =>
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.email.toLowerCase().includes(search.toLowerCase()) ||
            item.position.toLowerCase().includes(search.toLowerCase()),
        );
      }

      // Apply department filter
      if (department) {
        filteredData = filteredData.filter(
          (item) => item.department.toLowerCase() === department.toLowerCase(),
        );
      }

      // Apply status filter
      if (status) {
        filteredData = filteredData.filter(
          (item) => item.status.toLowerCase() === status.toLowerCase(),
        );
      }

      // Pagination
      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);

      // Calculate pagination info
      const totalItems = filteredData.length;
      const totalPages = Math.ceil(totalItems / limit);

      res.json({
        data: paginatedData,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalItems,
          itemsPerPage: parseInt(limit),
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
      });
    } catch (error) {
      console.error("Get employees error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
);

// @route   GET /api/data/departments
// @desc    Get unique departments
// @access  Private
dataRoutes.get(
  "/departments",
  authenticateToken,
  requireAuth,
  async (req, res) => {
    try {
      const departments = [
        ...new Set(dummyData.map((item) => item.department)),
      ];
      res.json({ departments });
    } catch (error) {
      console.error("Get departments error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
);

// @route   GET /api/data/stats
// @desc    Get employee statistics
// @access  Private
dataRoutes.get("/stats", authenticateToken, requireAuth, async (req, res) => {
  try {
    const totalEmployees = dummyData.length;
    const activeEmployees = dummyData.filter(
      (item) => item.status === "Active",
    ).length;
    const inactiveEmployees = totalEmployees - activeEmployees;

    const departmentStats = dummyData.reduce((acc, item) => {
      acc[item.department] = (acc[item.department] || 0) + 1;
      return acc;
    }, {});

    const avgSalary =
      dummyData.reduce((sum, item) => sum + item.salary, 0) / totalEmployees;

    res.json({
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      departmentStats,
      averageSalary: Math.round(avgSalary),
    });
  } catch (error) {
    console.error("Get stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// module.exports = router; 
export default dataRoutes;