"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Star, Users, Clock, ShoppingCart, Play, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function CourseDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [course, setCourse] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Mock course data - replace with API call
    setCourse({
      id: params.id,
      title: "تعلم JavaScript من الصفر",
      description: "دورة شاملة لتعلم JavaScript للمبتدئين مع أمثلة عملية وتطبيقات حقيقية",
      category: "Programming",
      instructor: {
        id: 1,
        name: "أحمد محمد",
        avatar: "/instructor-avatar.jpg",
        bio: "مدرب برمجة متخصص في JavaScript و React",
      },
      price: 299,
      rating: 4.8,
      totalRatings: 125,
      students: 1250,
      image: "/javascript-course.jpg",
      lessons: [
        {
          id: 1,
          title: "مقدمة إلى JavaScript",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 30,
        },
        {
          id: 2,
          title: "المتغيرات والأنواع",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 45,
        },
        {
          id: 3,
          title: "الدوال والكائنات",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 60,
        },
        {
          id: 4,
          title: "DOM و Events",
          videoUrl: "https://res.cloudinary.com/demo/video/upload/v1234567890/sample.mp4",
          duration: 50,
        },
      ],
      reviews: [
        {
          id: 1,
          student: "محمد علي",
          rating: 5,
          comment: "كورس ممتاز جداً، شرح واضح وسهل الفهم",
        },
        {
          id: 2,
          student: "سارة حسن",
          rating: 4.5,
          comment: "محتوى رائع لكن يحتاج المزيد من الأمثلة العملية",
        },
      ],
    })
    setLoading(false)
  }, [params.id])

  const handleEnroll = async () => {
    if (!user) {
      router.push("/login")
      return
    }

    setPaymentLoading(true)
    setError("")

    try {
      const token = localStorage.getItem("token")

      // Initiate Paymob payment
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/paymob/initiate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ courseId: params.id }),
      })

      if (!response.ok) {
        throw new Error("فشل في بدء عملية الدفع")
      }

      const data = await response.json()

      // Redirect to Paymob iframe
      const iframeUrl = `https://accept.paymob.com/api/acceptance/iframes/${data.iframeId}?payment_token=${data.paymentKey}`
      window.location.href = iframeUrl
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ ما")
    } finally {
      setPaymentLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">جاري التحميل...</p>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">لم يتم العثور على الكورس</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
              <p className="text-xl text-gray-600 mb-6">{course.description}</p>

              <div className="flex flex-wrap gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Star size={20} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-gray-900">{course.rating}</span>
                  <span className="text-gray-600">({course.totalRatings} تقييم)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={20} className="text-blue-600" />
                  <span className="text-gray-600">{course.students} طالب</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-green-600" />
                  <span className="text-gray-600">{course.lessons.length} دروس</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {course.instructor.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{course.instructor.name}</p>
                  <p className="text-sm text-gray-600">{course.instructor.bio}</p>
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-20">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />

                <div className="mb-6">
                  <p className="text-gray-600 text-sm mb-2">السعر</p>
                  <p className="text-4xl font-bold text-blue-600">{course.price} ج.م</p>
                </div>

                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2">
                    <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button
                  onClick={handleEnroll}
                  disabled={paymentLoading || isEnrolled}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-smooth disabled:opacity-50 mb-3"
                >
                  <ShoppingCart size={20} />
                  {isEnrolled ? "مسجل بالفعل" : paymentLoading ? "جاري المعالجة..." : "الالتحاق الآن"}
                </button>

                <p className="text-xs text-gray-600 text-center">ضمان استرجاع المال خلال 30 يوم</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {/* Lessons */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">محتوى الكورس</h2>
              <div className="space-y-3">
                {course.lessons.map((lesson: any, index: number) => (
                  <Link
                    key={lesson.id}
                    href={isEnrolled ? `/courses/${params.id}/lesson/${lesson.id}` : "#"}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-smooth ${
                      isEnrolled
                        ? "bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-transparent cursor-pointer"
                        : "bg-gray-50 opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{lesson.title}</p>
                      <p className="text-sm text-gray-600">{lesson.duration} دقيقة</p>
                    </div>
                    {isEnrolled && <Play size={20} className="text-blue-600" />}
                  </Link>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">تقييمات الطلاب</h2>
              <div className="space-y-6">
                {course.reviews.map((review: any) => (
                  <div key={review.id} className="pb-6 border-b border-gray-200 last:border-b-0">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {review.student.charAt(0)}
                      </div>
                      <p className="font-semibold text-gray-900">{review.student}</p>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
                        />
                      ))}
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">معلومات الكورس</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">الفئة</p>
                  <p className="font-semibold text-gray-900">{course.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">عدد الدروس</p>
                  <p className="font-semibold text-gray-900">{course.lessons.length}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">المستوى</p>
                  <p className="font-semibold text-gray-900">مبتدئ</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">اللغة</p>
                  <p className="font-semibold text-gray-900">العربية</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
