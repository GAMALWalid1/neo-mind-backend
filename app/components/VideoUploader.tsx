"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X, Play, AlertCircle } from "lucide-react"

interface VideoUploaderProps {
  onUploadComplete: (data: { url: string; duration: number }) => void
  onError?: (error: string) => void
}

export default function VideoUploader({ onUploadComplete, onError }: VideoUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("video/")) {
      setError("يرجى اختيار ملف فيديو صحيح")
      onError?.("Invalid file type")
      return
    }

    // Validate file size (500MB max)
    if (file.size > 500 * 1024 * 1024) {
      setError("حجم الملف كبير جداً (الحد الأقصى 500MB)")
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
      formData.append("video", file)

      const token = localStorage.getItem("token")
      const xhr = new XMLHttpRequest()

      // Track upload progress
      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100
          setProgress(percentComplete)
        }
      })

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText)
          onUploadComplete({
            url: response.url,
            duration: response.duration,
          })
          setPreview(null)
          setProgress(0)
        } else {
          setError("فشل تحميل الفيديو")
          onError?.("Upload failed")
        }
        setUploading(false)
      })

      xhr.addEventListener("error", () => {
        setError("حدث خطأ أثناء التحميل")
        onError?.("Upload error")
        setUploading(false)
      })

      xhr.open("POST", `${process.env.NEXT_PUBLIC_API_URL}/api/upload/video`)
      xhr.setRequestHeader("Authorization", `Bearer ${token}`)
      xhr.send(formData)
    } catch (err) {
      setError("حدث خطأ ما")
      onError?.(err instanceof Error ? err.message : "Unknown error")
      setUploading(false)
    }
  }

  const handleClear = () => {
    setPreview(null)
    setProgress(0)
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
        accept="video/*"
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
            <p className="font-semibold text-gray-900">اختر ملف فيديو</p>
            <p className="text-sm text-gray-600">أو اسحب الملف هنا (الحد الأقصى 500MB)</p>
          </div>
        </button>
      ) : (
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
              <Play size={24} className="text-gray-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">الفيديو جاهز للتحميل</p>
              <p className="text-sm text-gray-600">انقر على "تحميل" لبدء العملية</p>
            </div>
            <button
              onClick={handleClear}
              disabled={uploading}
              className="p-2 hover:bg-red-100 rounded-lg transition-smooth disabled:opacity-50"
            >
              <X size={20} className="text-red-600" />
            </button>
          </div>

          {uploading && (
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-900">جاري التحميل</span>
                <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2">
              <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
