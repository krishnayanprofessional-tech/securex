"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { QuizCard } from "@/components/security-quiz/quiz-card"
import { motion } from "framer-motion"

export default function SecurityQuizPage() {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Security Awareness Quiz</h1>
          <p className="text-muted-foreground mt-2">
            Test your cybersecurity knowledge with 10 multiple-choice questions.
            See how much you know about staying safe online!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <QuizCard />
        </motion.div>
      </div>
    </DashboardLayout>
  )
}