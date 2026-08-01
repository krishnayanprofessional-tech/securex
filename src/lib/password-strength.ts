export interface PasswordAnalysis {
  score: number // 0-100
  label: string
  color: string
  entropy: number
  timeToCrack: string
  suggestions: string[]
  checks: {
    length: boolean
    uppercase: boolean
    lowercase: boolean
    numbers: boolean
    symbols: boolean
    noRepeats: boolean
  }
}

export function analyzePassword(password: string): PasswordAnalysis {
  const checks = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /[0-9]/.test(password),
    symbols: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    noRepeats: !/(.)\1{2,}/.test(password)
  }

  // Calculate entropy
  let charsetSize = 0
  if (checks.lowercase) charsetSize += 26
  if (checks.uppercase) charsetSize += 26
  if (checks.numbers) charsetSize += 10
  if (checks.symbols) charsetSize += 32
  
  const entropy = password.length > 0 
    ? Math.floor(password.length * Math.log2(charsetSize || 1))
    : 0

  // Calculate score (0-100)
  let score = 0
  if (checks.length) score += 25
  if (checks.uppercase) score += 15
  if (checks.lowercase) score += 15
  if (checks.numbers) score += 15
  if (checks.symbols) score += 20
  if (checks.noRepeats) score += 10
  
  // Bonus for longer passwords
  if (password.length >= 16) score += 10
  if (password.length >= 20) score += 10

  score = Math.min(100, score)

  // Determine label and color
  let label: string
  let color: string
  
  if (score < 20) {
    label = "Very Weak"
    color = "#ef4444" // red
  } else if (score < 40) {
    label = "Weak"
    color = "#f97316" // orange
  } else if (score < 60) {
    label = "Fair"
    color = "#eab308" // yellow
  } else if (score < 80) {
    label = "Strong"
    color = "#22c55e" // green
  } else {
    label = "Very Strong"
    color = "#06b6d4" // cyan
  }

  // Calculate time to crack
  const timeToCrack = calculateTimeToCrack(entropy)

  // Generate suggestions
  const suggestions: string[] = []
  if (!checks.length) suggestions.push("Make your password at least 12 characters long")
  if (!checks.uppercase) suggestions.push("Add uppercase letters (A-Z)")
  if (!checks.lowercase) suggestions.push("Add lowercase letters (a-z)")
  if (!checks.numbers) suggestions.push("Add numbers (0-9)")
  if (!checks.symbols) suggestions.push("Add special characters (!@#$%^&*)")
  if (!checks.noRepeats) suggestions.push("Avoid repeating characters (e.g., 'aaa')")
  if (password.length < 16 && checks.length) suggestions.push("Consider making your password longer for extra security")

  return {
    score,
    label,
    color,
    entropy,
    timeToCrack,
    suggestions,
    checks
  }
}

function calculateTimeToCrack(entropy: number): string {
  // Assuming 100 billion guesses per second (modern GPU cluster)
  const guessesPerSecond = 100_000_000_000
  const seconds = Math.pow(2, entropy) / guessesPerSecond

  if (seconds < 1) return "Instantly"
  if (seconds < 60) return `${Math.floor(seconds)} seconds`
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours`
  if (seconds < 31536000) return `${Math.floor(seconds / 86400)} days`
  if (seconds < 315360000) return `${Math.floor(seconds / 31536000)} years`
  if (seconds < 315360000000) return `${Math.floor(seconds / 315360000)} centuries`
  return "Millions of years"
}