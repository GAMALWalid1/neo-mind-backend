"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Star, Sparkles, ChevronRight } from "lucide-react"

export default function RecommendationWidget() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) return

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/recommendations`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setRecommendations(data.slice(0, 3))
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [])

  if (loading || recommendations.length === 0) return null

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200 p-6 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={24} className="text-blue-600" />
        <h3 className="text-lg font-bold text-gray-900">موصى به لك</h3>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        {recommendations.map((rec: any) => (
          <Link
            key={rec.course._id}
            href={`/courses/${rec.course._id}`}
            className="bg-white rounded-lg p-4 hover:shadow-md transition-smooth"
          >
            <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{rec.course.title}</h4>
            <p className="text-xs text-gray-600 mb-3">{rec.reason}</p>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-semibold text-gray-900">{rec.course.rating}</span>
              </div>
              <span className="text-sm font-bold text-blue-600">{rec.course.price} ج.م</span>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/dashboard/recommendations"
        className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth"
      >
        عرض جميع التوصيات
        <ChevronRight size={16} />
      </Link>
    </div>
  )
}
