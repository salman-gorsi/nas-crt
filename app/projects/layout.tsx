"use client"

import type React from "react"
import { LanguageProvider } from "@/lib/language-context"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import StickyWhatsApp from "@/components/ui/sticky-whatsapp"

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <LanguageProvider>
      <Header />
      {children}
      <StickyWhatsApp />
      <Footer />
    </LanguageProvider>
  )
}
