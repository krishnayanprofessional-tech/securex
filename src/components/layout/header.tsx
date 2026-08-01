"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onMenuClick: () => void
  isSidebarCollapsed: boolean
  onToggleSidebar: () => void
}

export function Header({ onMenuClick, isSidebarCollapsed, onToggleSidebar }: HeaderProps) {
  return (
    <header className="h-12 border-b border-[#1a1a1a] bg-[#0a0a0a] sticky top-0 z-30 flex items-center px-4">
      <Button variant="ghost" size="icon" onClick={onMenuClick} className="md:hidden h-7 w-7">
        <Menu className="h-4 w-4 text-[#888]" />
      </Button>
      <h1 className="text-sm font-semibold md:hidden">
        Secure<span className="text-[#22c55e]">X</span>
      </h1>
    </header>
  )
}