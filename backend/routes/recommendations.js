const express = require("express")
const Course = require("../models/Course")
const User = require("../models/User")
const Recommendation = require("../models/Recommendation")
const { auth } = require("../middleware/auth")
const { generateRecommendations } = require("../utils/aiRecommendations")

const router = express.Router()

// Get AI recommendations for user
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    const allCourses = await Course.find({ isPublished: true })

    // Check if we have cached recommendations
    let recommendation = await Recommendation.findOne({ user: req.user.id })

    // Generate new recommendations if not cached or older than 7 days
    if (!recommendation || new Date() - recommendation.updatedAt > 7 * 24 * 60 * 60 * 1000) {
      const recommendedCourses = await generateRecommendations(user, allCourses)

      recommendation = await Recommendation.findOneAndUpdate(
        { user: req.user.id },
        {
          user: req.user.id,
          recommendedCourses,
          basedOnCategories: [...new Set(user.enrolledCourses.map((c) => c.category))],
          basedOnRatings: true,
          updatedAt: new Date(),
        },
        { upsert: true, new: true },
      )
    }

    // Populate course details
    await recommendation.populate({
      path: "recommendedCourses.course",
      select: "title description category price rating students instructor",
      populate: { path: "instructor", select: "name avatar" },
    })

    res.json(recommendation.recommendedCourses)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get trending courses (AI-powered)
router.get("/trending", async (req, res) => {
  try {
    const trendingCourses = await Course.find({ isPublished: true })
      .sort({ students: -1, rating: -1 })
      .limit(6)
      .populate("instructor", "name avatar")

    res.json(trendingCourses)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get similar courses
router.get("/similar/:courseId", async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId)

    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    // Find courses in same category with similar rating
    const similarCourses = await Course.find({
      _id: { $ne: req.params.courseId },
      category: course.category,
      isPublished: true,
      rating: { $gte: course.rating - 0.5, $lte: course.rating + 0.5 },
    })
      .limit(6)
      .populate("instructor", "name avatar")

    res.json(similarCourses)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
