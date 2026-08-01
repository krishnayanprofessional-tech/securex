export interface HeaderCheck {
  name: string
  status: "present" | "missing"
  value: string
  description: string
  severity: "critical" | "important" | "recommended"
}

export interface SecurityHeadersResult {
  domain: string
  headers: HeaderCheck[]
  grade: string
  score: number
  timestamp: string
  summary: string
}

// Mock header values for known domains
const mockHeaders: Record<string, Record<string, string>> = {
  "google.com": {
    "Content-Security-Policy": "default-src 'self'; script-src 'self'",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=()",
    "X-XSS-Protection": "1; mode=block"
  },
  "github.com": {
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "origin-when-cross-origin"
  },
  "example-phishing.com": {
    "X-Frame-Options": "SAMEORIGIN"
  }
}

const securityHeaders: { name: string; description: string; severity: HeaderCheck["severity"] }[] = [
  {
    name: "Content-Security-Policy",
    description: "Prevents XSS attacks by controlling which resources can be loaded",
    severity: "critical"
  },
  {
    name: "Strict-Transport-Security",
    description: "Forces HTTPS connections and prevents SSL stripping attacks",
    severity: "critical"
  },
  {
    name: "X-Content-Type-Options",
    description: "Prevents MIME type sniffing and related attacks",
    severity: "important"
  },
  {
    name: "X-Frame-Options",
    description: "Prevents clickjacking by controlling iframe embedding",
    severity: "important"
  },
  {
    name: "Referrer-Policy",
    description: "Controls how much referrer information is sent with requests",
    severity: "recommended"
  },
  {
    name: "Permissions-Policy",
    description: "Controls which browser features and APIs can be used",
    severity: "recommended"
  },
  {
    name: "X-XSS-Protection",
    description: "Enables browser's built-in XSS filter (legacy)",
    severity: "recommended"
  },
  {
    name: "X-Permitted-Cross-Domain-Policies",
    description: "Controls cross-domain requests from Adobe products",
    severity: "recommended"
  }
]

// Hash function for consistent results
function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash)
}

export function scanHeaders(domain: string): SecurityHeadersResult {
  // Check if we have mock data for this domain
  let headers: HeaderCheck[] = []
  
  if (mockHeaders[domain]) {
    // Use predefined mock data
    const domainHeaders = mockHeaders[domain]
    headers = securityHeaders.map(h => ({
      name: h.name,
      status: domainHeaders[h.name] ? "present" as const : "missing" as const,
      value: domainHeaders[h.name] || "",
      description: h.description,
      severity: h.severity
    }))
  } else {
    // Generate consistent mock results based on domain hash
    const hash = hashString(domain)
    
    headers = securityHeaders.map((h, index) => {
      // Use hash to determine if header is present (consistent for same domain)
      const isPresent = ((hash >> index) & 1) === 1 || index === 2 // X-Content-Type-Options is common
      
      return {
        name: h.name,
        status: isPresent ? "present" as const : "missing" as const,
        value: isPresent ? getMockValue(h.name) : "",
        description: h.description,
        severity: h.severity
      }
    })
  }

  const presentCount = headers.filter(h => h.status === "present").length
  const totalHeaders = headers.length
  const score = Math.round((presentCount / totalHeaders) * 100)
  
  const grade = calculateGrade(score)
  const summary = generateSummary(grade, presentCount, totalHeaders)

  return {
    domain,
    headers,
    grade,
    score,
    timestamp: new Date().toISOString(),
    summary
  }
}

function getMockValue(headerName: string): string {
  const values: Record<string, string> = {
    "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "X-XSS-Protection": "1; mode=block",
    "X-Permitted-Cross-Domain-Policies": "none"
  }
  return values[headerName] || "enabled"
}

function calculateGrade(score: number): string {
  if (score >= 90) return "A"
  if (score >= 80) return "B"
  if (score >= 70) return "C"
  if (score >= 60) return "D"
  if (score >= 50) return "E"
  return "F"
}

function generateSummary(grade: string, present: number, total: number): string {
  switch (grade) {
    case "A":
      return `Excellent! ${present}/${total} critical security headers are properly configured. Your domain has strong security header protection.`
    case "B":
      return `Good security posture with ${present}/${total} headers present. A few improvements can make it even better.`
    case "C":
      return `Adequate security with ${present}/${total} headers present. Several important headers are missing.`
    case "D":
      return `Below average security. Only ${present}/${total} headers are configured. Add missing headers to improve protection.`
    case "E":
      return `Poor security configuration. Only ${present}/${total} headers present. Your site is vulnerable to common attacks.`
    case "F":
      return `Critical security failure. Only ${present}/${total} headers present. Immediate action required to secure your domain.`
    default:
      return `${present}/${total} security headers present.`
  }
}