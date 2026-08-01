"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { navigationItems } from "@/lib/navigation"
import { Shield } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface SidebarProps {
  isCollapsed: boolean
}

export function Sidebar({ isCollapsed }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-[#0a0a0a] border-r border-[#1a1a1a] transition-all duration-300 hidden md:block",
        isCollapsed ? "w-[56px]" : "w-[200px]"
      )}
    >
      <div className="flex items-center h-12 px-4 border-b border-[#1a1a1a]">
        <div className="flex items-center gap-2 overflow-hidden">
          <Shield className="w-5 h-5 text-[#22c55e] flex-shrink-0" />
          {!isCollapsed && (
            <span className="font-semibold text-sm tracking-tight whitespace-nowrap">
              Secure<span className="text-[#22c55e]">X</span>
            </span>
          )}
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-3rem)] py-3">
        <nav className="space-y-0.5 px-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 px-2.5 py-2 rounded text-sm transition-colors",
                  isActive
                    ? "bg-[#1a1a1a] text-white"
                    : "text-[#666] hover:text-white hover:bg-[#111]",
                  isCollapsed && "justify-center px-0"
                )}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {!isCollapsed && <span>{item.title}</span>}
              </Link>
            )
          })}
        </nav>
      </ScrollArea>
    </aside>
  )
}