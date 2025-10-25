const { OpenAI } = require("openai")

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Generate AI-powered course recommendations
async function generateRecommendations(user, allCourses) {
  try {
    // Get user's enrolled courses
    const enrolledCourseIds = user.enrolledCourses || []
    const enrolledCourses = allCourses.filter((c) => enrolledCourseIds.includes(c._id.toString()))

    // Extract categories and topics from enrolled courses
    const userCategories = [...new Set(enrolledCourses.map((c) => c.category))]
    const userTopics = enrolledCourses.map((c) => c.title).join(", ")

    // Create prompt for AI
    const prompt = `
    Based on a user's learning history, recommend the most relevant courses.
    
    User's enrolled courses: ${userTopics || "No courses yet"}
    User's preferred categories: ${userCategories.join(", ") || "All categories"}
    
    Available courses:
    ${allCourses
      .map(
        (c) => `
    - Title: ${c.title}
    - Category: ${c.category}
    - Description: ${c.description}
    - Rating: ${c.rating}
    - Students: ${c.students}
    `,
      )
      .join("\n")}
    
    Please recommend 5-6 courses that would be most beneficial for this user based on their learning path.
    Consider:
    1. Progression from current skills
    2. Category preferences
    3. Course quality (rating and student count)
    4. Complementary skills
    
    Return a JSON array with objects containing: courseTitle, reason, relevanceScore (0-100)
    `

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert educational advisor. Provide personalized course recommendations in JSON format.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    })

    // Parse AI response
    const aiResponse = response.choices[0].message.content
    const recommendations = JSON.parse(aiResponse)

    // Match recommendations with actual courses
    const recommendedCourses = recommendations
      .map((rec) => {
        const course = allCourses.find((c) => c.title.toLowerCase().includes(rec.courseTitle.toLowerCase()))
        return course
          ? {
              course: course._id,
              title: course.title,
              reason: rec.reason,
              score: rec.relevanceScore,
            }
          : null
      })
      .filter((c) => c !== null)

    return recommendedCourses
  } catch (error) {
    console.error("Error generating AI recommendations:", error)
    // Fallback to category-based recommendations
    return generateCategoryBasedRecommendations(user, allCourses)
  }
}

// Fallback: Category-based recommendations
function generateCategoryBasedRecommendations(user, allCourses) {
  const enrolledCourseIds = user.enrolledCourses || []
  const enrolledCourses = allCourses.filter((c) => enrolledCourseIds.includes(c._id.toString()))

  const userCategories = [...new Set(enrolledCourses.map((c) => c.category))]
  const preferredCategory = userCategories[0] || "Programming"

  // Get courses in same category, sorted by rating
  const recommendations = allCourses
    .filter((c) => !enrolledCourseIds.includes(c._id.toString()) && c.category === preferredCategory)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)
    .map((c) => ({
      course: c._id,
      title: c.title,
      reason: `Based on your interest in ${preferredCategory}`,
      score: Math.round(c.rating * 20),
    }))

  return recommendations
}

module.exports = {
  generateRecommendations,
  generateCategoryBasedRecommendations,
}
