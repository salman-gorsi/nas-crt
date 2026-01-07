"use client"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import LanguageToggle from "@/components/ui/language-toggle"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, t } = useLanguage()
  const isArabic = language === "ar"

  const scrollToSection = (id: string) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${isArabic ? "rtl" : "ltr"}`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <div
          className="flex items-center gap-1 md:gap-2 cursor-pointer flex-shrink-0"
          onClick={() => scrollToSection("hero")}
        >
          <img src="/nas-creative-logo.png" alt="NAS Creative" className="h-10 w-auto" />
          <span className="text-base md:text-lg font-bold text-foreground hidden sm:inline whitespace-nowrap">
            NAS Creative
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden gap-6 lg:flex">
          <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            {t("header.about")}
          </Link>
          <Link href="/services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            {t("header.services")}
          </Link>
          <Link
            href="/scope-of-work"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            {t("header.scopeOfWork")}
          </Link>
          <Link
            href="/projects/residential"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            {t("header.projects")}
          </Link>
          <Link href="/team" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            {t("header.team")}
          </Link>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            {t("header.contact")}
          </button>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-4">
          <LanguageToggle />
          <button
            onClick={() => scrollToSection("contact")}
            className="hidden md:block px-4 md:px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            {t("header.getQuote")}
          </button>

          <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className={`flex flex-col gap-4 p-4 ${isArabic ? "rtl" : "ltr"}`}>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t("header.about")}
            </Link>
            <Link href="/services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t("header.services")}
            </Link>
            <Link
              href="/scope-of-work"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {t("header.scopeOfWork")}
            </Link>
            <Link
              href="/projects/residential"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {t("header.projects")}
            </Link>
            <Link href="/team" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t("header.team")}
            </Link>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors text-left"
            >
              {t("header.contact")}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              {t("header.getQuote")}
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
