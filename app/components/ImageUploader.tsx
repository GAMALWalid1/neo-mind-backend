"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X } from "lucide-react"

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void
  onError?: (error: string) => void
}

export default function ImageUploader({ onUploadComplete, onError }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("يرجى اختيار صورة صحيحة")
      onError?.("Invalid file type")
      return
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setError("حجم الملف كبير جداً (الحد الأقصى 10MB)")
      onError?.("File too large")
      return
    }

    // Create preview
    const url = URL.createObjectURL(file)
    setPreview(url)

    // Upload file
    await uploadFile(file)
  }

  const uploadFile = async (file: File) => {
    setUploading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("image", file)

      const token = localStorage.getItem("token")
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload/image`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error("فشل تحميل الصورة")
      }

      const data = await response.json()
      onUploadComplete(data.url)
      setPreview(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ ما")
      onError?.(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setUploading(false)
    }
  }

  const handleClear = () => {
    setPreview(null)
    setError("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        disabled={uploading}
        className="hidden"
      />

      {!preview ? (
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="w-full p-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-600 transition-smooth disabled:opacity-50 flex flex-col items-center justify-center gap-3"
        >
          <Upload size={32} className="text-gray-400" />
          <div className="text-center">
            <p className="font-semibold text-gray-900">اختر صورة</p>
            <p className="text-sm text-gray-600">أو اسحب الملف هنا (الحد الأقصى 10MB)</p>
          </div>
        </button>
      ) : (
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <div className="flex items-center gap-4 mb-4">
            <img src={preview || "/placeholder.svg"} alt="Preview" className="w-16 h-16 object-cover rounded-lg" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900">الصورة جاهزة للتحميل</p>
              <p className="text-sm text-gray-600">{uploading ? "جاري التحميل..." : "تم التحميل بنجاح"}</p>
            </div>
            <button
              onClick={handleClear}
              disabled={uploading}
              className="p-2 hover:bg-red-100 rounded-lg transition-smooth disabled:opacity-50"
            >
              <X size={20} className="text-red-600" />
            </button>
          </div>

          {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">{error}</div>}
        </div>
      )}
    </div>
  )
}
