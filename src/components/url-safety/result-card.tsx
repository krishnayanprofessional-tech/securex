"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, ShieldAlert, ShieldX, Globe, User, Clock, Tag } from "lucide-react"
import { URLSafetyResult } from "@/lib/url-safety"

interface ResultCardProps {
  result: URLSafetyResult
}

export function ResultCard({ result }: ResultCardProps) {
  const statusConfig = {
    safe: {
      icon: Shield,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
      badgeVariant: "default" as const,
      label: "Safe"
    },
    suspicious: {
      icon: ShieldAlert,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20",
      badgeVariant: "secondary" as const,
      label: "Suspicious"
    },
    malicious: {
      icon: ShieldX,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/20",
      badgeVariant: "destructive" as const,
      label: "Malicious"
    }
  }

  const config = statusConfig[result.status]
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`border ${config.borderColor} ${config.bgColor}`}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${config.bgColor}`}>
                <Icon className={`w-6 h-6 ${config.color}`} />
              </div>
              <div>
                <CardTitle className="text-xl">{result.url}</CardTitle>
                <CardDescription>Safety Check Results</CardDescription>
              </div>
            </div>
            <Badge variant={config.badgeVariant} className="text-sm px-3 py-1">
              {config.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Trust Score Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Trust Score</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold"
                style={{ color: getScoreColor(result.trustScore) }}
              >
                {result.trustScore}/100
              </motion.span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.trustScore}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ backgroundColor: getScoreColor(result.trustScore) }}
              />
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Domain Age</div>
                <div className="text-sm font-medium">{result.domainAge}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Registrant</div>
                <div className="text-sm font-medium">{result.registrant}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Category</div>
                <div className="text-sm font-medium">{result.category}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Last Checked</div>
                <div className="text-sm font-medium">
                  {new Date(result.lastChecked).toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>

          {/* Details List */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Detailed Report</h4>
            <ul className="space-y-1">
              {result.details.map((detail, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span className="mt-1">•</span>
                  {detail}
                </motion.li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function getScoreColor(score: number): string {
  if (score >= 70) return "#22c55e"
  if (score >= 40) return "#eab308"
  return "#ef4444"
}