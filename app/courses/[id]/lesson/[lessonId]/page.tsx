"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"
import LessonViewer from "@/app/components/LessonViewer"

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const [course, setCourse] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isEnrolled, setIsEnrolled] = useState(false)

  useEffect(() => {
    // Check if user is enrolled
    const user = localStorage.getItem("user")
    if (!user) {
      router.push("/login")
      return
    }

    // Mock course data - replace with API call
    setCourse({
      id: params.id,
      title: "تعلم JavaScript من الصفر",
      lessons: [
        {
          id: 1,
          title: "مقدمة إلى JavaScript",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 30,
          description: "في هذا الدرس سنتعرف على أساسيات JavaScript وكيفية البدء",
        },
        {
          id: 2,
          title: "المتغيرات والأنواع",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 45,
          description: "تعلم كيفية التعامل مع المتغيرات والأنواع المختلفة",
        },
        {
          id: 3,
          title: "الدوال والكائنات",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 60,
          description: "فهم الدوال والكائنات في JavaScript",
        },
        {
          id: 4,
          title: "DOM و Events",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 50,
          description: "التعامل مع DOM والأحداث في المتصفح",
        },
      ],
    })
    setIsEnrolled(true)
    setLoading(false)
  }, [params.id, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">جاري التحميل...</p>
      </div>
    )
  }

  if (!isEnrolled) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">يجب أن تكون مسجلاً في الكورس لمشاهدة الدروس</p>
          <button
            onClick={() => router.push(`/courses/${params.id}`)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            العودة إلى الكورس
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => router.push(`/courses/${params.id}`)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowRight size={20} />
            العودة إلى الكورس
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LessonViewer
          lessons={course.lessons}
          initialLessonId={Number(params.lessonId)}
          courseTitle={course.title}
          onLessonComplete={(lessonId) => {
            console.log(`Lesson ${lessonId} completed`)
            // Save progress to backend
          }}
        />
      </div>
    </div>
  )
}
