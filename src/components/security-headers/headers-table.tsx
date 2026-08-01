"use client"

import { motion } from "framer-motion"
import { Check, X, Shield, ShieldAlert, Info } from "lucide-react"
import { HeaderCheck } from "@/lib/security-headers"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface HeadersTableProps {
  headers: HeaderCheck[]
}

export function HeadersTable({ headers }: HeadersTableProps) {
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      case "important":
        return <Badge variant="secondary">Important</Badge>
      case "recommended":
        return <Badge variant="outline">Recommended</Badge>
      default:
        return null
    }
  }

  const presentCount = headers.filter(h => h.status === "present").length
  const totalCount = headers.length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Headers Detail</h3>
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1 text-green-500">
            <Check className="w-4 h-4" />
            {presentCount} Present
          </span>
          <span className="flex items-center gap-1 text-red-500">
            <X className="w-4 h-4" />
            {totalCount - presentCount} Missing
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">Header Name</TableHead>
              <TableHead className="w-[100px]">Status</TableHead>
              <TableHead className="w-[100px]">Severity</TableHead>
              <TableHead>Value / Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {headers.map((header, index) => (
              <motion.tr
                key={header.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group"
              >
                <TableCell className="font-mono text-sm">
                  {header.name}
                </TableCell>
                <TableCell>
                  {header.status === "present" ? (
                    <span className="flex items-center gap-1 text-green-500">
                      <Check className="w-4 h-4" />
                      Present
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-500">
                      <X className="w-4 h-4" />
                      Missing
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  {getSeverityBadge(header.severity)}
                </TableCell>
                <TableCell>
                  {header.status === "present" ? (
                    <code className="text-xs bg-muted px-2 py-1 rounded">
                      {header.value}
                    </code>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      {header.description}
                    </span>
                  )}
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}