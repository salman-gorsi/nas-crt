import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Cairo } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/lib/language-context"

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
})

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["200","300","400","500","600","700","800","900"],
  variable: "--font-arabic",
})

export const metadata: Metadata = {
  title: "NAS Creative | Premium Construction Solutions",
  description:
    "NAS Creative - Leading construction company delivering quality residential, commercial, and industrial projects with expertise and innovation across Saudi Arabia.",
  icons: {
    icon: "/nas-creative-logo.png",
    apple: "/nas-creative-logo.png",
    shortcut: "/nas-creative-logo.png",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable}`}
    >
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
