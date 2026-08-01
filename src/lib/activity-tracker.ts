export interface Activity {
  id: string
  action: string
  tool: string
  timestamp: number
  details?: string
}

const STORAGE_KEY = "securex-activity"
const MAX_ACTIVITIES = 20

export function getActivities(): Activity[] {
  if (typeof window === "undefined") return []
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function addActivity(action: string, tool: string, details?: string): void {
  if (typeof window === "undefined") return
  
  try {
    const activities = getActivities()
    
    const newActivity: Activity = {
      id: Date.now().toString(),
      action,
      tool,
      timestamp: Date.now(),
      details
    }
    
    activities.unshift(newActivity)
    
    // Keep only the most recent activities
    if (activities.length > MAX_ACTIVITIES) {
      activities.length = MAX_ACTIVITIES
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities))
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

export function clearActivities(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
}

export function formatTimestamp(timestamp: number): string {
  const now = Date.now()
  const diff = now - timestamp
  
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  
  if (seconds < 5) return "Just now"
  if (seconds < 60) return `${seconds}s ago`
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  
  return new Date(timestamp).toLocaleDateString()
}