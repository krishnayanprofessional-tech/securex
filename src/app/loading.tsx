import { Skeleton } from "@/components/ui/skeleton"
import { Shield } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar Skeleton */}
        <div className="hidden md:block w-64 h-screen border-r border-border p-4 space-y-4">
          <div className="flex items-center gap-2 mb-8">
            <Shield className="w-8 h-8 text-primary" />
            <Skeleton className="h-6 w-24" />
          </div>
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>

        {/* Main Content Skeleton */}
        <div className="flex-1 p-8">
          <Skeleton className="h-16 w-full mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-96" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-40" />
              ))}
            </div>
            <Skeleton className="h-64 w-full mt-8" />
          </div>
        </div>
      </div>
    </div>
  )
}