"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield, ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0c0c0c] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center space-y-6 p-8"
      >
        <Shield className="w-16 h-16 text-[#22c55e] mx-auto" />
        
        <h1 className="text-6xl font-bold text-white">404</h1>
        <h2 className="text-xl font-semibold text-[#aaa]">Page Not Found</h2>
        <p className="text-[#555] max-w-md mx-auto text-sm">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <Link href="/">
          <Button className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}