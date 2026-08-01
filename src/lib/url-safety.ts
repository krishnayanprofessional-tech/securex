export interface URLSafetyResult {
  url: string
  status: "safe" | "suspicious" | "malicious"
  trustScore: number
  domainAge: string
  registrant: string
  lastChecked: string
  details: string[]
  category: string
}

// Mock database of known domains
const mockDatabase: Record<string, Partial<URLSafetyResult>> = {
  "google.com": {
    status: "safe",
    trustScore: 98,
    domainAge: "25 years",
    registrant: "Google LLC",
    category: "Search Engine"
  },
  "github.com": {
    status: "safe",
    trustScore: 95,
    domainAge: "16 years",
    registrant: "GitHub, Inc.",
    category: "Development"
  },
  "microsoft.com": {
    status: "safe",
    trustScore: 97,
    domainAge: "33 years",
    registrant: "Microsoft Corporation",
    category: "Technology"
  },
  "apple.com": {
    status: "safe",
    trustScore: 96,
    domainAge: "35 years",
    registrant: "Apple Inc.",
    category: "Technology"
  },
  "amazon.com": {
    status: "safe",
    trustScore: 94,
    domainAge: "29 years",
    registrant: "Amazon Technologies, Inc.",
    category: "E-commerce"
  },
  "example-phishing.com": {
    status: "malicious",
    trustScore: 5,
    domainAge: "2 days",
    registrant: "Hidden",
    category: "Phishing"
  },
  "suspicious-site.ru": {
    status: "suspicious",
    trustScore: 35,
    domainAge: "1 month",
    registrant: "Unknown",
    category: "Suspicious"
  },
  "malware-host.xyz": {
    status: "malicious",
    trustScore: 8,
    domainAge: "5 days",
    registrant: "Anonymous",
    category: "Malware"
  }
}

export function extractDomain(url: string): string {
  try {
    // Add protocol if missing
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url
    }
    const urlObj = new URL(url)
    return urlObj.hostname.replace(/^www\./, "")
  } catch {
    return url.replace(/^www\./, "").split("/")[0]
  }
}

// Simple hash function for consistent results
function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash)
}

export function checkURLSafety(url: string): URLSafetyResult {
  const domain = extractDomain(url)
  
  // Check mock database first
  if (mockDatabase[domain]) {
    const data = mockDatabase[domain]
    return {
      url: domain,
      status: data.status || "safe",
      trustScore: data.trustScore || 50,
      domainAge: data.domainAge || "Unknown",
      registrant: data.registrant || "Unknown",
      lastChecked: new Date().toISOString(),
      details: generateDetails(data.status || "safe"),
      category: data.category || "Unknown"
    }
  }

  // Generate consistent result based on domain hash
  const hash = hashString(domain)
  const score = 50 + (hash % 41) // Range: 50-90, consistent for same domain
  
  let status: "safe" | "suspicious" | "malicious"
  if (score >= 70) {
    status = "safe"
  } else if (score >= 40) {
    status = "suspicious"
  } else {
    status = "malicious"
  }

  // Use hash to determine age and registrant consistently
  const ages = [
    "6 months", "1 year", "2 years", "3 years", "5 years", 
    "7 years", "8 years", "10 years", "12 years"
  ]
  
  const categories = ["Business", "Personal", "Technology", "E-commerce", "Entertainment", "Education"]
  
  return {
    url: domain,
    status,
    trustScore: score,
    domainAge: ages[hash % ages.length],
    registrant: hash % 2 === 0 ? "Public Registration" : "Private Registration",
    lastChecked: new Date().toISOString(),
    details: generateDetails(status),
    category: categories[hash % categories.length]
  }
}

function generateDetails(status: string): string[] {
  switch (status) {
    case "safe":
      return [
        "Domain has a good reputation",
        "No malicious activity detected",
        "SSL certificate is valid",
        "Not listed in any blacklists",
        "Domain has been active for a significant time"
      ]
    case "suspicious":
      return [
        "Domain was recently registered",
        "Limited historical data available",
        "Mixed security indicators",
        "Some blacklist flags found",
        "Exercise caution when proceeding"
      ]
    case "malicious":
      return [
        "Domain is flagged as malicious",
        "Multiple blacklist entries found",
        "Associated with phishing campaigns",
        "SSL certificate issues detected",
        "Do not visit this site"
      ]
    default:
      return []
  }
}