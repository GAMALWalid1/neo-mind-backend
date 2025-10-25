"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"

export default function AnalyticsPage() {
  const revenueData = [
    { month: "يناير", revenue: 5000 },
    { month: "فبراير", revenue: 8000 },
    { month: "مارس", revenue: 12000 },
    { month: "أبريل", revenue: 15000 },
    { month: "مايو", revenue: 18000 },
    { month: "يونيو", revenue: 22000 },
  ]

  const enrollmentData = [
    { month: "يناير", students: 150 },
    { month: "فبراير", students: 280 },
    { month: "مارس", students: 420 },
    { month: "أبريل", students: 580 },
    { month: "مايو", students: 750 },
    { month: "يونيو", students: 950 },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">الإحصائيات والتحليلات</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">الإيرادات الشهرية</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Enrollment Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">عدد الطلاب الجدد</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="students" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
