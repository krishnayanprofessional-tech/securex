"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Shield, Key, Link, Globe, ArrowUpRight } from "lucide-react"
import NextLink from "next/link"
import { getActivities, formatTimestamp, Activity as ActivityType } from "@/lib/activity-tracker"

const tools = [
  { title: "Password Strength", desc: "Real-time entropy analysis", icon: Shield, href: "/password-strength" },
  { title: "Password Generator", desc: "Cryptographically secure", icon: Key, href: "/password-generator" },
  { title: "URL Safety", desc: "Domain reputation check", icon: Link, href: "/url-safety" },
  { title: "Security Headers", desc: "HTTP header audit", icon: Globe, href: "/security-headers" },
]

export default function Home() {
  const [activities, setActivities] = useState<ActivityType[]>([])
  const [metrics, setMetrics] = useState({
    securityScore: "0/100",
    scansToday: "0",
    threatsBlocked: "0",
  })

  useEffect(() => {
    const allActivities = getActivities()
    setActivities(allActivities.slice(0, 5))
    
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
    
    const todayActivities = allActivities.filter(a => a.timestamp >= todayStart)
    const scansToday = todayActivities.length
    
    const threatsFound = allActivities.filter(a => 
      a.details?.includes("malicious") || 
      a.details?.includes("suspicious") ||
      a.details?.includes("breaches found") ||
      a.details?.includes("Grade: F") ||
      a.details?.includes("Grade: E") ||
      a.details?.includes("Grade: D")
    ).length
    
    let securityScore = 100
    if (threatsFound > 0) securityScore = Math.max(0, 100 - (threatsFound * 15))
    if (scansToday === 0) securityScore = 0
    
    setMetrics({
      securityScore: scansToday > 0 ? `${securityScore}/100` : "0/100",
      scansToday: scansToday.toString(),
      threatsBlocked: threatsFound.toString(),
    })
    
    const interval = setInterval(() => {
      const refreshed = getActivities()
      setActivities(refreshed.slice(0, 5))
      
      const refreshedToday = refreshed.filter(a => a.timestamp >= todayStart)
      const refreshedThreats = refreshed.filter(a => 
        a.details?.includes("malicious") || 
        a.details?.includes("suspicious") ||
        a.details?.includes("breaches found") ||
        a.details?.includes("Grade: F") ||
        a.details?.includes("Grade: E") ||
        a.details?.includes("Grade: D")
      ).length
      
      let score = 100
      if (refreshedThreats > 0) score = Math.max(0, 100 - (refreshedThreats * 15))
      if (refreshedToday.length === 0) score = 0
      
      setMetrics({
        securityScore: refreshedToday.length > 0 ? `${score}/100` : "0/100",
        scansToday: refreshedToday.length.toString(),
        threatsBlocked: refreshedThreats.toString(),
      })
    }, 30000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <p className="text-[11px] text-[#555] uppercase tracking-wider mb-1">Overview</p>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-md p-4">
            <p className="text-[11px] text-[#555] uppercase tracking-wider mb-1">Security Score</p>
            <p className={`text-2xl font-semibold ${metrics.scansToday === "0" ? "text-[#555]" : metrics.securityScore === "100/100" ? "text-[#22c55e]" : "text-[#eab308]"}`}>
              {metrics.securityScore}
            </p>
            <p className="text-[10px] text-[#555] mt-1">
              {metrics.scansToday === "0" ? "Run a scan to calculate" : "Based on today's scans"}
            </p>
          </div>
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-md p-4">
            <p className="text-[11px] text-[#555] uppercase tracking-wider mb-1">Scans Today</p>
            <p className="text-2xl font-semibold text-white">{metrics.scansToday}</p>
            <p className="text-[10px] text-[#555] mt-1">Security checks performed</p>
          </div>
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-md p-4">
            <p className="text-[11px] text-[#555] uppercase tracking-wider mb-1">Threats Found</p>
            <p className={`text-2xl font-semibold ${metrics.threatsBlocked === "0" ? "text-[#22c55e]" : "text-red-400"}`}>
              {metrics.threatsBlocked}
            </p>
            <p className="text-[10px] text-[#555] mt-1">Issues detected today</p>
          </div>
        </div>

        <div>
          <p className="text-[11px] text-[#555] uppercase tracking-wider mb-3">Tools</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tools.map((tool, i) => {
              const Icon = tool.icon
              return (
                <NextLink key={i} href={tool.href}>
                  <div className="bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#22c55e]/30 rounded-md p-4 transition-colors cursor-pointer group flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#22c55e]" />
                      <div>
                        <p className="text-sm font-medium text-white">{tool.title}</p>
                        <p className="text-xs text-[#555]">{tool.desc}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#333] group-hover:text-[#22c55e] transition-colors" />
                  </div>
                </NextLink>
              )
            })}
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-white">Recent Activity</h3>
            {activities.length > 0 && (
              <span className="text-[11px] text-[#555]">
                {activities.length} recent {activities.length === 1 ? "action" : "actions"}
              </span>
            )}
          </div>
          
          {activities.length > 0 ? (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between py-2 border-b border-[#1a1a1a] last:border-0">
                  <div className="flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                    <div>
                      <span className="text-sm text-[#aaa]">{activity.action}</span>
                      <span className="text-[11px] text-[#555] ml-2">in {activity.tool}</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#555] whitespace-nowrap ml-4">
                    {formatTimestamp(activity.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-sm text-[#555]">
                No activity yet. Start by using one of the tools above.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}