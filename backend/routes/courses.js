const express = require("express")
const Course = require("../models/Course")
const Lesson = require("../models/Lesson")
const Review = require("../models/Review")
const { auth, instructorAuth } = require("../middleware/auth")

const router = express.Router()

// Get all courses
router.get("/", async (req, res) => {
  try {
    const { category, search } = req.query
    const query = { isPublished: true }

    if (category) query.category = category
    if (search) query.title = { $regex: search, $options: "i" }

    const courses = await Course.find(query).populate("instructor", "name avatar").sort({ createdAt: -1 })

    res.json(courses)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get single course
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("instructor", "name avatar bio")
      .populate("lessons")
      .populate({
        path: "reviews",
        populate: { path: "student", select: "name avatar" },
      })

    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    res.json(course)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create course (instructor only)
router.post("/", instructorAuth, async (req, res) => {
  try {
    const { title, description, category, price, language } = req.body

    const course = new Course({
      title,
      description,
      category,
      price,
      language: language || "ar",
      instructor: req.user.id,
    })

    await course.save()
    res.status(201).json(course)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add review
router.post("/:id/reviews", auth, async (req, res) => {
  try {
    const { rating, comment } = req.body

    const review = new Review({
      course: req.params.id,
      student: req.user.id,
      rating,
      comment,
    })

    await review.save()

    const course = await Course.findById(req.params.id)
    const allReviews = await Review.find({ course: req.params.id })

    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
    course.rating = avgRating
    course.totalRatings = allReviews.length
    await course.save()

    res.status(201).json(review)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
