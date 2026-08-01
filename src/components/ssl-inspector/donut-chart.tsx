"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { motion } from "framer-motion"

interface DonutChartProps {
  remainingPercentage: number
  daysUntilExpiry: number
}

export function DonutChart({ remainingPercentage, daysUntilExpiry }: DonutChartProps) {
  const expiredPercentage = 100 - remainingPercentage
  
  const data = [
    { name: "Remaining", value: remainingPercentage },
    { name: "Expired", value: Math.max(0, expiredPercentage) }
  ]

  const getColor = () => {
    if (daysUntilExpiry <= 0) return "#ef4444"
    if (daysUntilExpiry <= 30) return "#f97316"
    if (daysUntilExpiry <= 60) return "#eab308"
    return "#22c55e"
  }

  const color = getColor()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-48 h-48 mx-auto"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            strokeWidth={0}
          >
            <Cell fill={color} />
            <Cell fill="hsl(var(--muted))" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-2xl font-bold"
          style={{ color }}
        >
          {remainingPercentage}%
        </motion.span>
        <span className="text-xs text-muted-foreground">remaining</span>
      </div>
    </motion.div>
  )
}