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
  PieChart,
  Pie,
  Cell,
} from "recharts"

export default function AdminAnalyticsPage() {
  const revenueData = [
    { month: "يناير", revenue: 50000 },
    { month: "فبراير", revenue: 80000 },
    { month: "مارس", revenue: 120000 },
    { month: "أبريل", revenue: 150000 },
    { month: "مايو", revenue: 180000 },
    { month: "يونيو", revenue: 220000 },
  ]

  const userDistribution = [
    { name: "طلاب", value: 4500 },
    { name: "مدربون", value: 500 },
  ]

  const COLORS = ["#3b82f6", "#10b981"]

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

        {/* User Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">توزيع المستخدمين</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {userDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
