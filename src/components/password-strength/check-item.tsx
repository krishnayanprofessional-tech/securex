"use client"

import { Check, X } from "lucide-react"
import { motion } from "framer-motion"

interface CheckItemProps {
  label: string
  passed: boolean
}

export function CheckItem({ label, passed }: CheckItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2"
    >
      {passed ? (
        <Check className="w-4 h-4 text-green-500" />
      ) : (
        <X className="w-4 h-4 text-red-500" />
      )}
      <span className={passed ? "text-green-500" : "text-red-500"}>
        {label}
      </span>
    </motion.div>
  )
}