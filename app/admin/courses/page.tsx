"use client"

import { useState, useEffect } from "react"
import { Search, Trash2, Eye } from "lucide-react"

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredCourses, setFilteredCourses] = useState([])

  useEffect(() => {
    // Mock data - replace with API call
    setCourses([
      {
        id: 1,
        title: "تعلم JavaScript من الصفر",
        instructor: "أحمد محمد",
        category: "Programming",
        students: 1250,
        revenue: 25000,
        status: "published",
      },
      {
        id: 2,
        title: "تصميم الواجهات الحديثة",
        instructor: "فاطمة علي",
        category: "Design",
        students: 890,
        revenue: 18000,
        status: "published",
      },
      {
        id: 3,
        title: "أساسيات التسويق الرقمي",
        instructor: "أحمد محمد",
        category: "Marketing",
        students: 1560,
        revenue: 30000,
        status: "published",
      },
    ])
  }, [])

  useEffect(() => {
    const filtered = courses.filter(
      (course) =>
        course.title.includes(searchTerm) ||
        course.instructor.includes(searchTerm) ||
        course.category.includes(searchTerm),
    )
    setFilteredCourses(filtered)
  }, [courses, searchTerm])

  const handleDelete = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا الكورس؟")) {
      setCourses(courses.filter((c) => c.id !== id))
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">إدارة الكورسات</h1>

        {/* Search */}
        <div className="relative">
          <Search size={20} className="absolute right-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن كورس..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
          />
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">اسم الكورس</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">المدرب</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الفئة</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الطلاب</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الإيرادات</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الحالة</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course) => (
                <tr key={course.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900 font-medium">{course.title}</td>
                  <td className="px-6 py-4 text-gray-600">{course.instructor}</td>
                  <td className="px-6 py-4 text-gray-600">{course.category}</td>
                  <td className="px-6 py-4 text-gray-600">{course.students}</td>
                  <td className="px-6 py-4 text-gray-900 font-semibold">{course.revenue.toLocaleString()} ج.م</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                      {course.status === "published" ? "منشور" : "مسودة"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-blue-100 rounded-lg transition-smooth">
                        <Eye size={16} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(course.id)}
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
