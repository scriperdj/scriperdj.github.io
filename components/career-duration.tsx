"use client"

import { resumeData } from "@/data/resume"
import { useEffect, useState } from "react"

// Count from January 2012, excluding the earlier internship period.
export function CareerDuration({ compact = false }: { compact?: boolean }) {
  const [today, setToday] = useState<Date | null>(null)

  // The exported HTML can be served months after it was built.
  useEffect(() => {
    setToday(new Date())
  }, [])

  if (!today) return compact ? "SINCE 2012" : "experience"

  const years = today.getFullYear() - 2012
  return compact ? `${years}Y ${today.getMonth()}M` : `${years}+ years of experience`
}

export function ProfessionalSummary() {
  return (
    <>
      Distinguished technology leader with <CareerDuration /> architecting enterprise platforms and leading engineering teams.{" "}
      {resumeData.summary}
    </>
  )
}
