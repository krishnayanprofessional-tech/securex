"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Database, AlertTriangle, Shield } from "lucide-react"
import { Breach } from "@/lib/data-breach"

interface BreachCardProps {
  breach: Breach
  index: number
}

export function BreachCard({ breach, index }: BreachCardProps) {
  const severityConfig = {
    critical: { color: "text-red-500", bg: "bg-red-500/10", badge: "destructive" as const },
    high: { color: "text-orange-500", bg: "bg-orange-500/10", badge: "destructive" as const },
    medium: { color: "text-yellow-500", bg: "bg-yellow-500/10", badge: "secondary" as const },
    low: { color: "text-blue-500", bg: "bg-blue-500/10", badge: "secondary" as const }
  }

  const config = severityConfig[breach.severity]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="hover:bg-accent/50 transition-colors">
        <CardContent className="py-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${config.bg}`}>
                <AlertTriangle className={`w-5 h-5 ${config.color}`} />
              </div>
              <div>
                <h3 className="font-semibold">{breach.name}</h3>
                <p className="text-sm text-muted-foreground">{breach.domain}</p>
              </div>
            </div>
            <Badge variant={config.badge}>{breach.severity.toUpperCase()}</Badge>
          </div>

          <p className="text-sm text-muted-foreground mb-3">
            {breach.description}
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                Breached: {new Date(breach.breachDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {(breach.pwnCount / 1000000).toFixed(1)}M accounts
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1">
            {breach.dataClasses.map((dataClass, i) => (
              <Badge key={i} variant="outline" className="text-xs">
                {dataClass}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}