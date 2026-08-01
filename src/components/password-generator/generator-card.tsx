"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Key, RefreshCw, Copy, Check } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { generatePassword, PasswordOptions } from "@/lib/password-generator"
import { analyzePassword } from "@/lib/password-strength"
import { StrengthMeter } from "@/components/password-strength/strength-meter"
import { useToast } from "@/components/ui/use-toast"
import { addActivity } from "@/lib/activity-tracker"

export function GeneratorCard() {
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
    excludeAmbiguous: false
  })
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const analysis = password ? analyzePassword(password) : null

  const handleGenerate = () => {
    const newPassword = generatePassword(options)
    setPassword(newPassword)
    setCopied(false)
    addActivity("Password generated", "Password Generator", `Length: ${options.length}`)
  }

  const handleCopy = async () => {
    if (password) {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      toast({
        title: "Copied!",
        description: "Password copied to clipboard",
      })
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleToggle = (key: keyof PasswordOptions) => {
    setOptions(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))
  }

  return (
    <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Key className="w-5 h-5 text-[#22c55e]" />
          Password Generator
        </CardTitle>
        <CardDescription className="text-[#888]">
          Generate strong, random passwords with custom requirements
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label className="text-[#aaa]">Generated Password</Label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                value={password}
                readOnly
                placeholder="Click generate to create a password..."
                className="pr-20 font-mono bg-[#111] border-[#222] text-white"
              />
              {password && (
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy}>
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                          <Check className="h-4 w-4 text-[#22c55e]" />
                        </motion.div>
                      ) : (
                        <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                          <Copy className="h-4 w-4 text-[#888]" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>
              )}
            </div>
            <Button onClick={handleGenerate} className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
              <RefreshCw className="h-4 w-4 mr-2" />
              Generate
            </Button>
          </div>
        </div>

        {analysis && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            <StrengthMeter score={analysis.score} label={analysis.label} color={analysis.color} />
          </motion.div>
        )}

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-[#aaa]">Length</Label>
            <span className="text-2xl font-bold text-[#22c55e]">{options.length}</span>
          </div>
          <Slider
            value={[options.length]}
            onValueChange={([value]) => setOptions(prev => ({ ...prev, length: value }))}
            min={8}
            max={128}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-[#555]">
            <span>8</span>
            <span>128</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-[#aaa]">Character Types</Label>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="uppercase" className="cursor-pointer text-[#888]">Uppercase (A-Z)</Label>
              <Switch id="uppercase" checked={options.includeUppercase} onCheckedChange={() => handleToggle("includeUppercase")} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="lowercase" className="cursor-pointer text-[#888]">Lowercase (a-z)</Label>
              <Switch id="lowercase" checked={options.includeLowercase} onCheckedChange={() => handleToggle("includeLowercase")} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="numbers" className="cursor-pointer text-[#888]">Numbers (0-9)</Label>
              <Switch id="numbers" checked={options.includeNumbers} onCheckedChange={() => handleToggle("includeNumbers")} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="symbols" className="cursor-pointer text-[#888]">Symbols (!@#$%^&*)</Label>
              <Switch id="symbols" checked={options.includeSymbols} onCheckedChange={() => handleToggle("includeSymbols")} />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#1a1a1a]">
              <Label htmlFor="ambiguous" className="cursor-pointer text-[#888]">
                Exclude ambiguous characters
                <span className="block text-xs text-[#555]">I, l, 1, O, 0</span>
              </Label>
              <Switch id="ambiguous" checked={options.excludeAmbiguous} onCheckedChange={() => handleToggle("excludeAmbiguous")} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}