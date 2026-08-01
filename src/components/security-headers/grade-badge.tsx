"use client"

import { motion } from "framer-motion"

interface GradeBadgeProps {
  grade: string
  score: number
}

export function GradeBadge({ grade, score }: GradeBadgeProps) {
  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A": return { bg: "bg-green-500/10", text: "text-green-500", border: "border-green-500/20" }
      case "B": return { bg: "bg-blue-500/10", text: "text-blue-500", border: "border-blue-500/20" }
      case "C": return { bg: "bg-yellow-500/10", text: "text-yellow-500", border: "border-yellow-500/20" }
      case "D": return { bg: "bg-orange-500/10", text: "text-orange-500", border: "border-orange-500/20" }
      case "E": return { bg: "bg-red-500/10", text: "text-red-500", border: "border-red-500/20" }
      case "F": return { bg: "bg-red-700/10", text: "text-red-700", border: "border-red-700/20" }
      default: return { bg: "bg-muted", text: "text-muted-foreground", border: "border-border" }
    }
  }

  const colors = getGradeColor(grade)

  return (
    <div className="flex items-center gap-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        className={`w-20 h-20 rounded-2xl border-2 ${colors.border} ${colors.bg} flex items-center justify-center`}
      >
        <span className={`text-4xl font-bold ${colors.text}`}>{grade}</span>
      </motion.div>
      <div>
        <div className="text-sm text-muted-foreground">Overall Grade</div>
        <div className="text-2xl font-bold">{score}/100</div>
      </div>
    </div>
  )
}