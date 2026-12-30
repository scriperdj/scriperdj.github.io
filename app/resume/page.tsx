import { ProfessionalSummary } from "@/components/career-duration"
import { resumeData } from "@/data/resume"
import Image from "next/image"
import { Mail, Phone, Globe, Link2 } from "lucide-react"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-mono print:font-sans p-4 md:p-12 print:p-0 print:bg-white print:text-black">
      {/* Print-only styles for better A4 layout */}
      <style>{`
        @media print {
          @page { margin: 1cm; size: A4; }
          body { -webkit-print-color-adjust: exact; }
          section p { line-height: 1.38; }
          section li { line-height: 1.28; }
          section h3 { break-after: avoid; }
          a { text-decoration: none; color: inherit; }
        }
      `}</style>

      <div className="max-w-4xl mx-auto print:flex print:flex-col bg-zinc-900/50 border border-zinc-800 p-6 md:p-12 shadow-2xl print:shadow-none print:border-none print:bg-white print:p-0">
        {/* Header */}
        <header className="border-b-2 border-zinc-800 print:border-black mb-6 pb-6 print:mb-5 print:pb-5 flex flex-col-reverse sm:flex-row print:flex-row justify-between items-start gap-6">
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl print:text-3xl font-bold text-white print:text-black mb-2 tracking-tight">
              {resumeData.name}
            </h1>
            <h2 className="text-lg md:text-xl text-green-500 print:text-black font-bold mb-4 print:mb-2 print:text-base">{resumeData.title}</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 print:grid-cols-2 wrap-anywhere gap-x-4 gap-y-2 print:gap-y-1 print:text-xs text-sm text-zinc-400 print:text-zinc-600">
              <div className="flex items-center gap-2">
                <Mail size={14} className="shrink-0" />
                <a href={`mailto:${resumeData.contact.email}`} className="hover:text-green-500">
                  {resumeData.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={14} className="shrink-0" />
                <a href={resumeData.contact.website} className="hover:text-green-500">
                  {resumeData.contact.website.replace("https://", "")}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="shrink-0" />
                <span>{resumeData.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Link2 size={14} className="shrink-0" />
                <a href={resumeData.contact.linkedin} className="hover:text-green-500">
                  {resumeData.contact.linkedin.replace("https://www.", "")}
                </a>
              </div>
            </div>
          </div>

          <div className="relative shrink-0 w-28 h-28 md:w-40 md:h-40 rounded-xl overflow-hidden border-2 border-zinc-800 print:border-zinc-300 print:hidden">
            <Image src="/profile.png" alt={resumeData.name} fill className="object-cover object-top grayscale" />
          </div>
          <div className="hidden print:block relative shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 border-black">
            <Image src="/profile.png" alt={resumeData.name} fill className="object-cover object-top" />
          </div>
        </header>

        {/* Summary */}
        <section className="mb-6 print:mb-3">
          <h3 className="text-green-500 print:text-black font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 print:bg-black rounded-full"></span>
            Professional Summary
          </h3>
          <p className="leading-relaxed text-zinc-300 print:text-zinc-800 text-sm"><ProfessionalSummary /></p>
        </section>

        {/* Milestone Commits */}
        <section className="mb-6 print:mb-3">
          <h3 className="text-green-500 print:text-black font-bold uppercase tracking-wider mb-3 print:mb-1 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 print:bg-black rounded-full"></span>
            Key Achievements
          </h3>
          <div className="space-y-3 print:space-y-4">
            {resumeData.experienceHighlights?.map((highlight, i) => (
              <div key={i} className="break-inside-avoid">
                <div className="flex flex-col md:flex-row print:flex-row md:items-baseline justify-between gap-1 md:gap-4 mb-0.5">
                  <h4 className="text-sm font-bold text-white print:text-black">
                    <span className="mr-2 print:hidden">{highlight.icon}</span>
                    {highlight.title}
                  </h4>
                  <span className="text-xs text-green-500 print:text-zinc-600 font-medium md:max-w-[40%] md:text-right print:text-right">
                    {highlight.impact}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 print:text-zinc-700 print:text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </section>
        {/* Experience */}
        <section className="mb-6 print:mb-0 print:order-last print:break-before-page">
          <h3 className="text-green-500 print:text-black font-bold uppercase tracking-wider mb-4 print:mb-1 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 print:bg-black rounded-full"></span>
            Professional Experience
          </h3>
          <div className="space-y-6 print:space-y-4">
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="relative break-inside-avoid">
                <div className="flex flex-col sm:flex-row print:flex-row justify-between items-baseline mb-1 print:mb-0">
                  <div className="print:flex print:items-baseline print:gap-2">
                    <h4 className="text-base print:text-[15px] font-bold text-white print:text-black">{exp.role}</h4>
                    <p className="text-green-500 print:text-black font-medium text-sm">{exp.company}</p>
                  </div>
                  <span className="text-sm text-zinc-500 print:text-zinc-600 font-medium shrink-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-zinc-400 print:text-zinc-700 mb-2 print:mb-1 italic text-xs print:text-[13px]">{exp.description}</p>
                {exp.achievements && (
                  <ul className="space-y-1 print:space-y-0.5">
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className="text-xs print:text-[13px] text-zinc-300 print:text-zinc-800 flex items-start gap-2">
                        <span className="text-zinc-600 print:text-zinc-400 mt-0.5 print:mt-0">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
        {/* Technical Skills Matrix */}
        <section className="mb-6 print:mb-0 break-inside-avoid">
          <h3 className="text-green-500 print:text-black font-bold uppercase tracking-wider mb-3 print:mb-1 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 print:bg-black rounded-full"></span>
            Skills Matrix
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2 gap-3 print:gap-x-4 print:gap-y-1">
            {Object.entries(resumeData.technicalExpertise).map(([category, skills]) => (
              <div key={category} className="print:text-[11px] print:leading-tight">
                <h4 className="text-xs font-bold text-zinc-500 print:text-zinc-600 uppercase mb-1 print:inline print:mr-2 print:text-[11px]">
                  {category}
                </h4>
                <span className="block text-[11px] leading-relaxed text-zinc-300 print:inline print:leading-tight print:text-zinc-800">
                  {skills.join(" / ")}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
