"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { GeneratorCard } from "@/components/password-generator/generator-card"
import { motion } from "framer-motion"

export default function PasswordGeneratorPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Password Generator</h1>
          <p className="text-muted-foreground mt-2">
            Generate cryptographically secure random passwords. All generation happens locally in your browser.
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