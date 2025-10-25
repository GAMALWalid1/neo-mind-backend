"use client"

import { useState, useEffect } from "react"
import { Search, Trash2, Edit2 } from "lucide-react"

export default function AdminUsersPage() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredUsers, setFilteredUsers] = useState([])

  useEffect(() => {
    // Mock data - replace with API call
    setUsers([
      {
        id: 1,
        name: "محمد علي",
        email: "student1@neomind.com",
        role: "student",
        enrolledCourses: 3,
        joinDate: "2024-01-15",
      },
      {
        id: 2,
        name: "سارة حسن",
        email: "student2@neomind.com",
        role: "student",
        enrolledCourses: 2,
        joinDate: "2024-02-20",
      },
      {
        id: 3,
        name: "أحمد محمد",
        email: "instructor1@neomind.com",
        role: "instructor",
        enrolledCourses: 5,
        joinDate: "2024-01-10",
      },
      {
        id: 4,
        name: "فاطمة علي",
        email: "instructor2@neomind.com",
        role: "instructor",
        enrolledCourses: 3,
        joinDate: "2024-02-05",
      },
    ])
  }, [])

  useEffect(() => {
    const filtered = users.filter(
      (user) => user.name.includes(searchTerm) || user.email.includes(searchTerm) || user.role.includes(searchTerm),
    )
    setFilteredUsers(filtered)
  }, [users, searchTerm])

  const handleDelete = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا المستخدم؟")) {
      setUsers(users.filter((u) => u.id !== id))
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">إدارة المستخدمين</h1>

        {/* Search */}
        <div className="relative">
          <Search size={20} className="absolute right-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن مستخدم..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الاسم</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">البريد الإلكتروني</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">النوع</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الكورسات</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">تاريخ الانضمام</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900 font-medium">{user.name}</td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        user.role === "instructor" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {user.role === "instructor" ? "مدرب" : "طالب"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.enrolledCourses}</td>
                  <td className="px-6 py-4 text-gray-600">{user.joinDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-blue-100 rounded-lg transition-smooth">
                        <Edit2 size={16} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-smooth"
                      >
                        <Trash2 size={16} className="text-red-600" />
                      </button>
                    </div>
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
