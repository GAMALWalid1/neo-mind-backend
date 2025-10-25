import type React from "react"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata = {
  title: "NEO MIND - منصة التعليم الإلكترونية",
  description: "منصة تعليمية متقدمة لتعلم البرمجة والتصميم والتسويق",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${geistSans.className} ${geistMono.className}`}>{children}</body>
    </html>
  )
}
