"use client"

import type React from "react"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Plus, X } from "lucide-react"
import VideoUploader from "@/app/components/VideoUploader"

export default function EditCoursePage() {
  const params = useParams()
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "تعلم JavaScript من الصفر",
    description: "دورة شاملة لتعلم JavaScript",
    category: "Programming",
    price: 299,
  })
  const [lessons, setLessons] = useState([
    { id: 1, title: "مقدمة إلى JavaScript", videoUrl: "https://example.com/video1.mp4", duration: 30 },
  ])
  const [newLesson, setNewLesson] = useState({ title: "", videoUrl: "", duration: 0 })
  const [uploadingLesson, setUploadingLesson] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number.parseFloat(value) : value,
    }))
  }

  const handleVideoUploadComplete = (data: { url: string; duration: number }) => {
    setNewLesson((prev) => ({
      ...prev,
      videoUrl: data.url,
      duration: data.duration,
    }))
    setUploadingLesson(false)
  }

  const handleAddLesson = () => {
    if (newLesson.title && newLesson.videoUrl) {
      setLessons([...lessons, { ...newLesson, id: Date.now() }])
      setNewLesson({ title: "", videoUrl: "", duration: 0 })
    }
  }

  const handleRemoveLesson = (id: number) => {
    setLessons(lessons.filter((l) => l.id !== id))
  }

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          lessons,
        }),
      })

      if (!response.ok) {
        throw new Error("فشل حفظ الكورس")
      }

      router.push("/instructor/courses")
    } catch (error) {
      alert("حدث خطأ: " + (error instanceof Error ? error.message : "خطأ غير معروف"))
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">تعديل الكورس</h1>

      <form className="max-w-4xl space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">معلومات الكورس</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">اسم الكورس</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الوصف</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">الفئة</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                >
                  <option value="Programming">البرمجة</option>
                  <option value="Design">التصميم</option>
                  <option value="Business">الأعمال</option>
                  <option value="Marketing">التسويق</option>
                  <option value="Personal Development">التطوير الشخصي</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">السعر (ج.م)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Lessons with Video Upload */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">الدروس</h2>

          {lessons.length > 0 && (
            <div className="mb-6 space-y-3">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">{lesson.title}</p>
                    <p className="text-sm text-gray-600">{lesson.duration} دقيقة</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveLesson(lesson.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-smooth"
                  >
                    <X size={20} className="text-red-600" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">عنوان الدرس</label>
              <input
                type="text"
                value={newLesson.title}
                onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                placeholder="مثال: مقدمة إلى JavaScript"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">رفع الفيديو</label>
              <VideoUploader
                onUploadComplete={handleVideoUploadComplete}
                onError={(error) => alert("خطأ في التحميل: " + error)}
              />
            </div>

            {newLesson.videoUrl && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">تم تحميل الفيديو بنجاح ({newLesson.duration} ثانية)</p>
              </div>
            )}

            <button
              type="button"
              onClick={handleAddLesson}
              disabled={!newLesson.title || !newLesson.videoUrl}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth disabled:opacity-50"
            >
              <Plus size={20} />
              إضافة درس
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-smooth"
          >
            حفظ التغييرات
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-smooth"
          >
            إلغاء
          </button>
        </div>
      </form>
    </div>
  )
}
