"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Shield } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { analyzePassword, PasswordAnalysis } from "@/lib/password-strength"
import { StrengthMeter } from "@/components/password-strength/strength-meter"
import { CheckItem } from "@/components/password-strength/check-item"
import { addActivity } from "@/lib/activity-tracker"

const defaultAnalysis: PasswordAnalysis = {
  score: 0,
  label: "None",
  color: "#6b7280",
  entropy: 0,
  timeToCrack: "N/A",
  suggestions: [],
  checks: {
    length: false,
    uppercase: false,
    lowercase: false,
    numbers: false,
    symbols: false,
    noRepeats: false
  }
}

export default function PasswordStrengthPage() {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [analysis, setAnalysis] = useState<PasswordAnalysis>(defaultAnalysis)
  const [hasLogged, setHasLogged] = useState(false)

  useEffect(() => {
    if (password) {
      const result = analyzePassword(password)
      setAnalysis(result)
      
      if (password.length >= 8 && !hasLogged) {
        addActivity("Password strength analyzed", "Password Strength", `Score: ${result.score}/100`)
        setHasLogged(true)
      }
      
      if (password.length < 8 && hasLogged) {
        setHasLogged(false)
      }
    } else {
      setAnalysis(defaultAnalysis)
      setHasLogged(false)
    }
  }, [password, hasLogged])

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-white">Password Strength Analyzer</h1>
          <p className="text-[#888] mt-2">
            Test the strength of your password in real-time. All analysis is done locally - your password is never sent anywhere.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Shield className="w-5 h-5 text-[#22c55e]" />
                Password Input
              </CardTitle>
              <CardDescription className="text-[#888]">
                Type or paste your password below to analyze its strength
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#aaa]">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password..."
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                    className="pr-10 bg-[#111] border-[#222] text-white"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full text-[#888] hover:text-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <AnimatePresence>
                {password && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6"
                  >
                    <StrengthMeter score={analysis.score} label={analysis.label} color={analysis.color} />

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-[#111]">
                        <div className="text-sm text-[#888]">Entropy</div>
                        <div className="text-2xl font-bold text-white">{analysis.entropy} bits</div>
                      </div>
                      <div className="p-4 rounded-lg bg-[#111]">
                        <div className="text-sm text-[#888]">Time to Crack</div>
                        <div className="text-2xl font-bold text-white">{analysis.timeToCrack}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-[#aaa]">Requirements</h3>
                      <div className="grid grid-cols-2 gap-2">
                        <CheckItem label="At least 12 characters" passed={analysis.checks.length} />
                        <CheckItem label="Uppercase letters" passed={analysis.checks.uppercase} />
                        <CheckItem label="Lowercase letters" passed={analysis.checks.lowercase} />
                        <CheckItem label="Numbers" passed={analysis.checks.numbers} />
                        <CheckItem label="Special characters" passed={analysis.checks.symbols} />
                        <CheckItem label="No repeating chars" passed={analysis.checks.noRepeats} />
                      </div>
                    </div>

                    {analysis.suggestions.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-sm font-semibold text-[#eab308]">Suggestions</h3>
                        <ul className="space-y-1">
                          {analysis.suggestions.map((suggestion, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="text-sm text-[#888] flex items-start gap-2"
                            >
                              <span className="text-[#eab308] mt-1">•</span>
                              {suggestion}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}