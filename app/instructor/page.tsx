"use client"

import { useState, useEffect } from "react"
import { BarChart3, Users, BookOpen, TrendingUp } from "lucide-react"

export default function InstructorDashboard() {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalRevenue: 0,
    averageRating: 0,
  })

  useEffect(() => {
    // Mock data - replace with API call
    setStats({
      totalCourses: 5,
      totalStudents: 3200,
      totalRevenue: 45000,
      averageRating: 4.7,
    })
  }, [])

  const recentCourses = [
    {
      id: 1,
      title: "تعلم JavaScript من الصفر",
      students: 1250,
      revenue: 25000,
      rating: 4.8,
    },
    {
      id: 2,
      title: "React للمبتدئين",
      students: 980,
      revenue: 20000,
      rating: 4.6,
    },
    {
      id: 3,
      title: "Node.js المتقدم",
      students: 450,
      revenue: 15000,
      rating: 4.9,
    },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">مرحباً بك في لوحة التحكم</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">إجمالي الكورسات</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalCourses}</p>
            </div>
            <BookOpen size={40} className="text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">إجمالي الطلاب</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalStudents}</p>
            </div>
            <Users size={40} className="text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">إجمالي الإيرادات</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalRevenue.toLocaleString()} ج.م</p>
            </div>
            <TrendingUp size={40} className="text-purple-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">متوسط التقييم</p>
              <p className="text-3xl font-bold text-gray-900">{stats.averageRating}</p>
            </div>
            <BarChart3 size={40} className="text-yellow-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Recent Courses */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">الكورسات الأخيرة</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">اسم الكورس</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">عدد الطلاب</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الإيرادات</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">التقييم</th>
              </tr>
            </thead>
            <tbody>
              {recentCourses.map((course) => (
                <tr key={course.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900 font-medium">{course.title}</td>
                  <td className="px-6 py-4 text-gray-600">{course.students}</td>
                  <td className="px-6 py-4 text-gray-900 font-semibold">{course.revenue.toLocaleString()} ج.م</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                      {course.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
