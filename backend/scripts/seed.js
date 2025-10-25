const mongoose = require("mongoose")
const dotenv = require("dotenv")
const User = require("../models/User")
const Course = require("../models/Course")
const Lesson = require("../models/Lesson")

dotenv.config()

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to MongoDB")

    // Clear existing data
    await User.deleteMany({})
    await Course.deleteMany({})
    await Lesson.deleteMany({})

    // Create demo instructors
    const instructor1 = await User.create({
      name: "أحمد محمد",
      email: "ahmed@neomind.com",
      password: "password123",
      role: "instructor",
      bio: "مدرب برمجة متخصص في JavaScript و React",
      language: "ar",
    })

    const instructor2 = await User.create({
      name: "فاطمة علي",
      email: "fatima@neomind.com",
      password: "password123",
      role: "instructor",
      bio: "مصممة جرافيك وواجهات مستخدم",
      language: "ar",
    })

    // Create demo courses
    const course1 = await Course.create({
      title: "تعلم JavaScript من الصفر",
      description: "دورة شاملة لتعلم JavaScript للمبتدئين",
      category: "Programming",
      instructor: instructor1._id,
      price: 299,
      language: "ar",
      isPublished: true,
      rating: 4.8,
      totalRatings: 125,
    })

    const course2 = await Course.create({
      title: "تصميم الواجهات الحديثة",
      description: "تعلم أحدث تقنيات تصميم الواجهات",
      category: "Design",
      instructor: instructor2._id,
      price: 249,
      language: "ar",
      isPublished: true,
      rating: 4.9,
      totalRatings: 89,
    })

    const course3 = await Course.create({
      title: "أساسيات التسويق الرقمي",
      description: "تعلم استراتيجيات التسويق الرقمي الفعالة",
      category: "Marketing",
      instructor: instructor1._id,
      price: 199,
      language: "ar",
      isPublished: true,
      rating: 4.7,
      totalRatings: 156,
    })

    // Create demo lessons
    await Lesson.create({
      title: "مقدمة إلى JavaScript",
      description: "الدرس الأول في رحلتك مع JavaScript",
      course: course1._id,
      videoUrl: "https://example.com/video1.mp4",
      duration: 1800,
      order: 1,
    })

    await Lesson.create({
      title: "المتغيرات والأنواع",
      description: "تعلم عن المتغيرات وأنواع البيانات",
      course: course1._id,
      videoUrl: "https://example.com/video2.mp4",
      duration: 2400,
      order: 2,
    })

    // Create demo students
    const student1 = await User.create({
      name: "محمد علي",
      email: "student1@neomind.com",
      password: "password123",
      role: "student",
      language: "ar",
      enrolledCourses: [course1._id, course2._id],
    })

    const student2 = await User.create({
      name: "سارة حسن",
      email: "student2@neomind.com",
      password: "password123",
      role: "student",
      language: "ar",
      enrolledCourses: [course3._id],
    })

    // Update courses with students
    course1.students = [student1._id]
    course2.students = [student1._id]
    course3.students = [student2._id]

    await course1.save()
    await course2.save()
    await course3.save()

    console.log("Database seeded successfully")
    process.exit(0)
  } catch (error) {
    console.error("Error seeding database:", error)
    process.exit(1)
  }
}

seedDatabase()
