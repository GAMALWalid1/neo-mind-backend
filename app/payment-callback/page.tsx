"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { CheckCircle, XCircle, Loader } from "lucide-react"

export default function PaymentCallbackPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState("")

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const transactionId = searchParams.get("transaction_id")
        const paymentId = searchParams.get("payment_id")

        if (!transactionId || !paymentId) {
          setStatus("error")
          setMessage("معرف المعاملة غير صحيح")
          return
        }

        const token = localStorage.getItem("token")
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/paymob/verify`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ transactionId, paymentId }),
        })

        const data = await response.json()

        if (data.success) {
          setStatus("success")
          setMessage("تم الدفع بنجاح! سيتم تحويلك إلى لوحة التحكم...")
          setTimeout(() => {
            router.push("/dashboard")
          }, 3000)
        } else {
          setStatus("error")
          setMessage("فشل التحقق من الدفع. يرجى المحاولة مرة أخرى.")
        }
      } catch (error) {
        setStatus("error")
        setMessage("حدث خطأ أثناء التحقق من الدفع")
      }
    }

    verifyPayment()
  }, [searchParams, router])

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 text-center">
          {status === "loading" && (
            <>
              <Loader size={48} className="mx-auto text-blue-600 mb-4 animate-spin" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">جاري التحقق من الدفع</h1>
              <p className="text-gray-600">يرجى الانتظار...</p>
            </>
          )}

          {status === "success" && (
            <>
              <CheckCircle size={48} className="mx-auto text-green-600 mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">تم الدفع بنجاح</h1>
              <p className="text-gray-600 mb-6">{message}</p>
              <button
                onClick={() => router.push("/dashboard")}
                className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-smooth"
              >
                الذهاب إلى لوحة التحكم
              </button>
            </>
          )}

          {status === "error" && (
            <>
              <XCircle size={48} className="mx-auto text-red-600 mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">فشل الدفع</h1>
              <p className="text-gray-600 mb-6">{message}</p>
              <button
                onClick={() => router.back()}
                className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-smooth"
              >
                العودة
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
