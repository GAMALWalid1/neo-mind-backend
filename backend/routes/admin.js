const express = require("express")
const User = require("../models/User")
const Course = require("../models/Course")
const Payment = require("../models/Payment")
const { adminAuth } = require("../middleware/auth")

const router = express.Router()

// Get dashboard stats
router.get("/stats", adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalCourses = await Course.countDocuments()
    const totalRevenue = await Payment.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ])

    const recentPayments = await Payment.find({ status: "completed" })
      .sort({ createdAt: -1 })
      .limit(10)
      .populate("user", "name email")
      .populate("course", "title")

    res.json({
      totalUsers,
      totalCourses,
      totalRevenue: totalRevenue[0]?.total || 0,
      recentPayments,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all users
router.get("/users", adminAuth, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 })
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all courses
router.get("/courses", adminAuth, async (req, res) => {
  try {
    const courses = await Course.find().populate("instructor", "name email").sort({ createdAt: -1 })
    res.json(courses)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
