"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { GeneratorCard } from "@/components/hash-generator/generator-card"
import { motion } from "framer-motion"

export default function HashGeneratorPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Hash Generator</h1>
          <p className="text-muted-foreground mt-2">
            Generate cryptographic hashes using MD5, SHA-1, SHA-256, and SHA-512 algorithms. 
            All processing happens locally in your browser.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GeneratorCard />
        </motion.div>
      </div>
    </DashboardLayout>
  )
}