"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { allProjects, type Project } from "@/lib/project-data"
import ProjectCard from "@/components/ui/project-card"
import ProjectDetailModal from "@/components/ui/project-detail-modal"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

type CategoryType = "residential" | "offices" | "commercial" | "hotel" | "all"

export default function Projects() {
  const { language, t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<CategoryType>("all")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const categories: { id: CategoryType; label: string; path?: string }[] = [
    { id: "all", label: t("projects.all") },
    { id: "residential", label: t("projects.residential"), path: "/projects/residential" },
    { id: "offices", label: t("projects.offices"), path: "/projects/offices" },
    { id: "commercial", label: t("projects.commercial"), path: "/projects/commercial" },
    { id: "hotel", label: t("projects.hotels"), path: "/projects/hotel" },
  ]

  const filteredProjects =
    activeCategory === "all" ? allProjects.slice(0, 5) : allProjects.filter((p) => p.category === activeCategory)

  const isArabic = language === "ar"

  const handleCategoryClick = (category: CategoryType) => {
    setActiveCategory(category)
    if (category !== "all" && categories.find((c) => c.id === category)?.path) {
      window.location.href = categories.find((c) => c.id === category)?.path || "#"
    }
  }

  return (
    <>
      <section id="projects" className={`py-20 md:py-32 bg-muted/30 ${isArabic ? "rtl" : "ltr"}`}>
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("projects.title")}</h2>
            <p className="text-lg text-muted-foreground">{t("projects.description")}</p>
          </div>

          {/* Category Filter - No default active state, clean button styling */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="px-6 py-2 rounded-full font-medium transition-all bg-background border border-border text-foreground hover:border-primary hover:shadow-md"
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Projects Grid - Shows 5 projects by default (2 real + 3 dummy) */}
          <div className="grid gap-6 md:grid-cols-3">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="text-left hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <ProjectCard
                  title={isArabic ? project.titleAr || project.title : project.title}
                  image={project.image}
                  year={project.year}
                  category={project.category}
                />
              </button>
            ))}
          </div>

          {activeCategory === "all" && (
            <div className="flex justify-center mt-12">
              <Link
                href="/projects/residential"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105"
              >
                {isArabic ? "عرض جميع المشاريع" : "View All Projects"}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  )
}
