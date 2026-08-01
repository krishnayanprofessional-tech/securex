"use client"

import { motion } from "framer-motion"

interface StrengthMeterProps {
  score: number
  label: string
  color: string
}

export function StrengthMeter({ score, label, color }: StrengthMeterProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">Strength</span>
        <motion.span
          key={label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-sm font-semibold"
          style={{ color }}
        >
          {label}
        </motion.span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ 
            width: `${score}%`,
            backgroundColor: color
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}