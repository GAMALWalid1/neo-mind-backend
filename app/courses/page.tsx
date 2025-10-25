"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, Filter, Star, Users } from "lucide-react"

export default function CoursesPage() {
  const [courses, setCourses] = useState([])
  const [filteredCourses, setFilteredCourses] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("newest")

  const categories = ["all", "Programming", "Design", "Business", "Marketing", "Personal Development"]

  // Mock courses data
  const mockCourses = [
    {
      id: 1,
      title: "تعلم JavaScript من الصفر",
      category: "Programming",
      instructor: "أحمد محمد",
      price: 299,
      rating: 4.8,
      students: 1250,
      image: "/javascript-code.png",
    },
    {
      id: 2,
      title: "تصميم الواجهات الحديثة",
      category: "Design",
      instructor: "فاطمة علي",
      price: 249,
      rating: 4.9,
      students: 890,
      image: "/abstract-ui-elements.png",
    },
    {
      id: 3,
      title: "أساسيات التسويق الرقمي",
      category: "Marketing",
      instructor: "أحمد محمد",
      price: 199,
      rating: 4.7,
      students: 1560,
      image: "/marketing-strategy-meeting.png",
    },
    {
      id: 4,
      title: "React للمبتدئين",
      category: "Programming",
      instructor: "محمد علي",
      price: 349,
      rating: 4.6,
      students: 980,
      image: "/react-logo-abstract.png",
    },
    {
      id: 5,
      title: "أساسيات الأعمال",
      category: "Business",
      instructor: "سارة حسن",
      price: 179,
      rating: 4.5,
      students: 2100,
      image: "/business-meeting-diversity.png",
    },
    {
      id: 6,
      title: "تطوير الذات والقيادة",
      category: "Personal Development",
      instructor: "علي محمود",
      price: 149,
      rating: 4.9,
      students: 3200,
      image: "/personal-development.jpg",
    },
  ]

  useEffect(() => {
    setCourses(mockCourses)
  }, [])

  useEffect(() => {
    let filtered = courses

    if (selectedCategory !== "all") {
      filtered = filtered.filter((course) => course.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (course) => course.title.includes(searchTerm) || course.instructor.includes(searchTerm),
      )
    }

    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating)
    }

    setFilteredCourses(filtered)
  }, [courses, selectedCategory, searchTerm, sortBy])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">الكورسات المتاحة</h1>
          <p className="text-gray-600">اختر من بين مئات الكورسات المتخصصة</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-gray-200 sticky top-20">
              <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <Filter size={20} />
                التصفية
              </h3>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">البحث</label>
                <div className="relative">
                  <Search size={18} className="absolute right-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="ابحث عن كورس..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">الفئات</label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-right px-4 py-2 rounded-lg transition-smooth ${
                        selectedCategory === category
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {category === "all" ? "الكل" : category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">الترتيب</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                >
                  <option value="newest">الأحدث</option>
                  <option value="price-low">السعر: الأقل أولاً</option>
                  <option value="price-high">السعر: الأعلى أولاً</option>
                  <option value="rating">التقييم الأعلى</option>
                </select>
              </div>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <Link
                    key={course.id}
                    href={`/courses/${course.id}`}
                    className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-smooth"
                  >
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="mb-2">
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">
                          {course.category}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>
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
                ))
              ) : (
                <div className="col-span-2 text-center py-12">
                  <p className="text-gray-600 text-lg">لم يتم العثور على كورسات</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
