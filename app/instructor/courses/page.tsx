"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Edit2, Trash2, Eye, BookOpen } from "lucide-react"

export default function InstructorCoursesPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with API call
    setCourses([
      {
        id: 1,
        title: "تعلم JavaScript من الصفر",
        category: "Programming",
        students: 1250,
        rating: 4.8,
        status: "published",
        createdAt: "2024-01-15",
      },
      {
        id: 2,
        title: "React للمبتدئين",
        category: "Programming",
        students: 980,
        rating: 4.6,
        status: "published",
        createdAt: "2024-02-20",
      },
      {
        id: 3,
        title: "دورة جديدة قيد الإعداد",
        category: "Design",
        students: 0,
        rating: 0,
        status: "draft",
        createdAt: "2024-03-10",
      },
    ])
    setLoading(false)
  }, [])

  const handleDelete = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا الكورس؟")) {
      setCourses(courses.filter((c) => c.id !== id))
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">الكورسات الخاصة بي</h1>
        <Link
          href="/instructor/courses/create"
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth"
        >
          <Plus size={20} />
          إنشاء كورس جديد
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">لم تقم بإنشاء أي كورسات بعد</p>
          <Link
            href="/instructor/courses/create"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth"
          >
            إنشاء كورس الآن
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-smooth"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>الفئة: {course.category}</span>
                    <span>الطلاب: {course.students}</span>
                    <span>التقييم: {course.rating || "لم يتم التقييم بعد"}</span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    course.status === "published" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {course.status === "published" ? "منشور" : "مسودة"}
                </span>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/instructor/courses/${course.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-smooth"
                >
                  <Edit2 size={16} />
                  تعديل
                </Link>
                <Link
                  href={`/courses/${course.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-smooth"
                >
                  <Eye size={16} />
                  عرض
                </Link>
                <button
                  onClick={() => handleDelete(course.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-smooth"
                >
                  <Trash2 size={16} />
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
