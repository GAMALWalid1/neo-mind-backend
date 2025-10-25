"use client"

import { useState, useEffect } from "react"
import { Users, BookOpen, TrendingUp, DollarSign } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalRevenue: 0,
    totalInstructors: 0,
  })

  useEffect(() => {
    // Mock data - replace with API call
    setStats({
      totalUsers: 5000,
      totalCourses: 100,
      totalRevenue: 450000,
      totalInstructors: 50,
    })
  }, [])

  const recentPayments = [
    {
      id: 1,
      user: "محمد علي",
      course: "تعلم JavaScript",
      amount: 299,
      date: "2024-03-15",
      status: "completed",
    },
    {
      id: 2,
      user: "سارة حسن",
      course: "تصميم الواجهات",
      amount: 249,
      date: "2024-03-14",
      status: "completed",
    },
    {
      id: 3,
      user: "أحمد محمود",
      course: "التسويق الرقمي",
      amount: 199,
      date: "2024-03-13",
      status: "completed",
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
              <p className="text-gray-600 text-sm mb-1">إجمالي المستخدمين</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
            </div>
            <Users size={40} className="text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">إجمالي الكورسات</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalCourses}</p>
            </div>
            <BookOpen size={40} className="text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">إجمالي الإيرادات</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalRevenue.toLocaleString()} ج.م</p>
            </div>
            <DollarSign size={40} className="text-purple-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">إجمالي المدربين</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalInstructors}</p>
            </div>
            <TrendingUp size={40} className="text-yellow-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">آخر المدفوعات</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">المستخدم</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الكورس</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">المبلغ</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">التاريخ</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900 font-medium">{payment.user}</td>
                  <td className="px-6 py-4 text-gray-600">{payment.course}</td>
                  <td className="px-6 py-4 text-gray-900 font-semibold">{payment.amount} ج.م</td>
                  <td className="px-6 py-4 text-gray-600">{payment.date}</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                      {payment.status === "completed" ? "مكتملة" : "قيد الانتظار"}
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
