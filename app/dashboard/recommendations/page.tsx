"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Star, Users, Sparkles, TrendingUp } from "lucide-react"

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState([])
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const token = localStorage.getItem("token")

        // Fetch AI recommendations
        const recResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/recommendations`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (recResponse.ok) {
          const recData = await recResponse.json()
          setRecommendations(recData)
        }

        // Fetch trending courses
        const trendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/recommendations/trending`)

        if (trendResponse.ok) {
          const trendData = await trendResponse.json()
          setTrending(trendData)
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">جاري التحميل...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              NEO MIND
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition-smooth">
              العودة إلى لوحة التحكم
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* AI Recommendations */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles size={32} className="text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">التوصيات الذكية</h1>
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <p className="text-gray-600 mb-4">لا توجد توصيات حالياً. ابدأ بالتسجيل في بعض الكورسات أولاً!</p>
              <Link
                href="/courses"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth"
              >
                استكشف الكورسات
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {recommendations.map((rec: any) => (
                <Link
                  key={rec.course._id}
                  href={`/courses/${rec.course._id}`}
                  className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-smooth"
                >
                  <div className="p-6">
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">
                        موصى به
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{rec.course.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{rec.reason}</p>

                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-1">
                        <Star size={16} className="text-yellow-400 fill-yellow-400" />
                        <span className="font-semibold text-gray-900">{rec.course.rating}</span>
                      </div>
                      <span className="text-sm text-gray-600 flex items-center gap-1">
                        <Users size={14} />
                        {rec.course.students}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-blue-600">{rec.course.price} ج.م</span>
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-600">{rec.score}%</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Trending Courses */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp size={32} className="text-green-600" />
            <h2 className="text-3xl font-bold text-gray-900">الكورسات الرائجة</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {trending.map((course: any) => (
              <Link
                key={course._id}
                href={`/courses/${course._id}`}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-smooth"
              >
                <div className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full">
                      رائج
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{course.instructor.name}</p>

                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold text-gray-900">{course.rating}</span>
                    </div>
                    <span className="text-sm text-gray-600 flex items-center gap-1">
                      <Users size={14} />
                      {course.students}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-blue-600">{course.price} ج.م</span>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth">
                      التفاصيل
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
