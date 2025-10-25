"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, Star, Users, BookOpen, Zap } from "lucide-react"

export default function Home() {
  const [language, setLanguage] = useState("ar")

  const categories = [
    { id: 1, name: "البرمجة", icon: "💻", count: 24 },
    { id: 2, name: "التصميم", icon: "🎨", count: 18 },
    { id: 3, name: "الأعمال", icon: "📊", count: 15 },
    { id: 4, name: "التسويق", icon: "📢", count: 12 },
    { id: 5, name: "التطوير الشخصي", icon: "🚀", count: 20 },
  ]

  const featuredCourses = [
    {
      id: 1,
      title: "تعلم JavaScript من الصفر",
      instructor: "أحمد محمد",
      price: 299,
      rating: 4.8,
      students: 1250,
      image: "/javascript-course.jpg",
    },
    {
      id: 2,
      title: "تصميم الواجهات الحديثة",
      instructor: "فاطمة علي",
      price: 249,
      rating: 4.9,
      students: 890,
      image: "/ui-design-course.jpg",
    },
    {
      id: 3,
      title: "أساسيات التسويق الرقمي",
      instructor: "أحمد محمد",
      price: 199,
      rating: 4.7,
      students: 1560,
      image: "/digital-marketing-course.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                NEO MIND
              </Link>
              <div className="hidden md:flex gap-6">
                <Link href="/courses" className="text-gray-700 hover:text-blue-600 transition-smooth">
                  الكورسات
                </Link>
                <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-smooth">
                  عن المنصة
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-smooth">
                  تواصل معنا
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-smooth">
                دخول
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth"
              >
                إنشاء حساب
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">تعلم المهارات التي تحتاجها للنجاح</h1>
              <p className="text-xl text-gray-600 mb-8">
                منصة تعليمية متقدمة توفر لك أفضل الكورسات في البرمجة والتصميم والتسويق من أفضل المدربين
              </p>
              <div className="flex gap-4">
                <Link
                  href="/courses"
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth flex items-center gap-2"
                >
                  استكشف الكورسات
                  <ChevronRight size={20} />
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-smooth"
                >
                  تعرف أكثر
                </Link>
              </div>
            </div>
            <div className="bg-blue-100 rounded-2xl h-96 flex items-center justify-center">
              <img src="/online-learning-hero.jpg" alt="Hero" className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">5000+</div>
              <p className="text-gray-600">طالب نشط</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
              <p className="text-gray-600">كورس متاح</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <p className="text-gray-600">مدرب متخصص</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">4.8</div>
              <p className="text-gray-600">متوسط التقييم</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">الفئات الرئيسية</h2>
          <div className="grid md:grid-cols-5 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/courses?category=${category.name}`}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-smooth text-center"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count} كورس</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">الكورسات المميزة</h2>
            <Link href="/courses" className="text-blue-600 hover:text-blue-700 flex items-center gap-2">
              عرض الكل
              <ChevronRight size={20} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-smooth"
              >
                <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold text-gray-900">{course.rating}</span>
                    </div>
                    <span className="text-sm text-gray-600">({course.students} طالب)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-blue-600">{course.price} ج.م</span>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth">
                      التفاصيل
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">لماذا تختار NEO MIND؟</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl">
              <BookOpen size={40} className="text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">محتوى عالي الجودة</h3>
              <p className="text-gray-600">كورسات مصممة بعناية من قبل خبراء في المجال مع محتوى محدث باستمرار</p>
            </div>
            <div className="bg-white p-8 rounded-xl">
              <Users size={40} className="text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">مجتمع نشط</h3>
              <p className="text-gray-600">تفاعل مع آلاف الطلاب والمدربين وتبادل الخبرات والمعرفة</p>
            </div>
            <div className="bg-white p-8 rounded-xl">
              <Zap size={40} className="text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">تعلم بسرعتك</h3>
              <p className="text-gray-600">تعلم في وقتك الخاص مع إمكانية الوصول للمحتوى في أي وقت ومن أي مكان</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">ابدأ رحلتك التعليمية اليوم</h2>
          <p className="text-xl text-blue-100 mb-8">انضم إلى آلاف الطلاب الذين يتعلمون مع NEO MIND</p>
          <Link
            href="/register"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-smooth"
          >
            إنشاء حساب مجاني
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">NEO MIND</h3>
              <p className="text-sm">منصة تعليمية متقدمة لتطوير مهاراتك</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">الروابط</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/courses" className="hover:text-white">
                    الكورسات
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white">
                    عن المنصة
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    تواصل معنا
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="mailto:support@neomind.com" className="hover:text-white">
                    support@neomind.com
                  </a>
                </li>
                <li>
                  <a href="mailto:admin@neomind.com" className="hover:text-white">
                    admin@neomind.com
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">المتابعة</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 NEO MIND. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
