"use client"

import { useLanguage } from "@/lib/language-context"
import { allProjects } from "@/lib/project-data"
import ProjectDetailCard from "@/components/ui/project-detail-card"

export default function CommercialProjects() {
  const { language, t } = useLanguage()
  const projects = allProjects.filter((p) => p.category === "commercial")
  const isArabic = language === "ar"

  return (
    <div className={`${isArabic ? "rtl" : "ltr"}`}>
      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px] overflow-hidden bg-gradient-to-r from-slate-900 via-amber-900 to-slate-900">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('/commercial-shopping-mall.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">{t("projects.commercial")}</h1>
            <p className="text-xl md:text-2xl text-gray-200">
              {language === "ar" ? "مشاريع تجارية متقدمة وحديثة" : "Advanced Commercial Development Projects"}
            </p>
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="space-y-20">
            {projects.map((project, index) => (
              <ProjectDetailCard
                key={project.id}
                project={project}
                imagePosition={index % 2 === 0 ? "right" : "left"}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
