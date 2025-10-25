"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, CheckCircle, Clock } from "lucide-react"
import VideoPlayer from "./VideoPlayer"

interface Lesson {
  id: number
  title: string
  videoUrl: string
  duration: number
  description?: string
  completed?: boolean
}

interface LessonViewerProps {
  lessons: Lesson[]
  initialLessonId?: number
  courseTitle: string
  onLessonComplete?: (lessonId: number) => void
}

export default function LessonViewer({ lessons, initialLessonId, courseTitle, onLessonComplete }: LessonViewerProps) {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(lessons.findIndex((l) => l.id === initialLessonId) || 0)
  const [completedLessons, setCompletedLessons] = useState<number[]>([])
  const [watchedProgress, setWatchedProgress] = useState<Record<number, number>>({})

  const currentLesson = lessons[currentLessonIndex]

  const handlePreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1)
    }
  }

  const handleNextLesson = () => {
    if (currentLessonIndex < lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1)
    }
  }

  const handleVideoProgress = (progress: number) => {
    setWatchedProgress((prev) => ({
      ...prev,
      [currentLesson.id]: progress,
    }))

    // Mark as completed if watched 90% of the video
    if (progress / currentLesson.duration > 0.9 && !completedLessons.includes(currentLesson.id)) {
      setCompletedLessons([...completedLessons, currentLesson.id])
      onLessonComplete?.(currentLesson.id)
    }
  }

  const isLessonCompleted = completedLessons.includes(currentLesson.id)
  const progressPercentage = Math.min(100, ((watchedProgress[currentLesson.id] || 0) / currentLesson.duration) * 100)

  return (
    <div className="grid md:grid-cols-4 gap-6">
      {/* Main Video Player */}
      <div className="md:col-span-3">
        <VideoPlayer
          videoUrl={currentLesson.videoUrl}
          title={currentLesson.title}
          duration={currentLesson.duration}
          onProgress={handleVideoProgress}
        />

        {/* Lesson Info */}
        <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{currentLesson.title}</h2>
              <p className="text-gray-600 mt-2">
                الدرس {currentLessonIndex + 1} من {lessons.length}
              </p>
            </div>
            {isLessonCompleted && (
              <div className="flex items-center gap-2 px-3 py-1 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle size={20} className="text-green-600" />
                <span className="text-sm font-semibold text-green-600">مكتمل</span>
              </div>
            )}
          </div>

          {currentLesson.description && <p className="text-gray-600 mb-4">{currentLesson.description}</p>}

          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{currentLesson.duration} دقيقة</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex gap-4">
          <button
            onClick={handlePreviousLesson}
            disabled={currentLessonIndex === 0}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} />
            الدرس السابق
          </button>
          <button
            onClick={handleNextLesson}
            disabled={currentLessonIndex === lessons.length - 1}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            الدرس التالي
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Lessons Sidebar */}
      <div className="md:col-span-1">
        <div className="bg-white rounded-lg border border-gray-200 p-4 sticky top-20">
          <h3 className="font-bold text-gray-900 mb-4">محتوى الكورس</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {lessons.map((lesson, index) => (
              <button
                key={lesson.id}
                onClick={() => setCurrentLessonIndex(index)}
                className={`w-full text-right p-3 rounded-lg transition-colors ${
                  currentLessonIndex === index
                    ? "bg-blue-50 border border-blue-200"
                    : "hover:bg-gray-50 border border-transparent"
                }`}
              >
                <div className="flex items-start gap-2">
                  {completedLessons.includes(lesson.id) ? (
                    <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-1" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{lesson.title}</p>
                    <p className="text-xs text-gray-600">{lesson.duration} دقيقة</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
