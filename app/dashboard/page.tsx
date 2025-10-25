"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpen, LogOut, Settings, User } from "lucide-react"

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null)
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "student") {
      if (parsedUser.role === "instructor") {
        router.push("/instructor")
      } else if (parsedUser.role === "admin") {
        router.push("/admin")
      }
      return
    }

    setUser(parsedUser)

    // Mock enrolled courses - replace with API call
    setEnrolledCourses([
      {
        id: 1,
        title: "تعلم JavaScript من الصفر",
        instructor: "أحمد محمد",
        progress: 65,
        image: "/javascript-course.jpg",
      },
      {
        id: 2,
        title: "تصميم الواجهات الحديثة",
        instructor: "فاطمة علي",
        progress: 40,
        image: "/ui-design-course.jpg",
      },
    ])
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              NEO MIND
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard/profile" className="p-2 hover:bg-gray-100 rounded-lg transition-smooth">
                <User size={20} className="text-gray-700" />
              </Link>
              <Link href="/dashboard/settings" className="p-2 hover:bg-gray-100 rounded-lg transition-smooth">
                <Settings size={20} className="text-gray-700" />
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-smooth"
              >
                <LogOut size={20} />
                تسجيل الخروج
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">مرحباً {user.name}</h1>
          <p className="text-gray-600">استمر في تعلمك وطور مهاراتك</p>
        </div>

        {/* Enrolled Courses */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">الكورسات المسجلة</h2>
          {enrolledCourses.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4">لم تسجل في أي كورسات بعد</p>
              <Link
                href="/courses"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth"
              >
                استكشف الكورسات
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.id}`}
                  className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-smooth"
                >
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">التقدم</span>
                        <span className="text-sm font-semibold text-gray-900">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>

                    <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth">
                      متابعة الدراسة
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
