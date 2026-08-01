"use client"

import { motion } from "framer-motion"

interface JSONViewerProps {
  data: Record<string, any>
  title: string
  color: string
  bgColor: string
  borderColor: string
}

export function JSONViewer({ data, title, color, bgColor, borderColor }: JSONViewerProps) {
  const formatJSON = (obj: Record<string, any>): string => {
    return JSON.stringify(obj, null, 2)
  }

  const highlightJSON = (json: string): React.ReactElement => {
    return (
      <pre className="text-sm font-mono overflow-x-auto">
        {json.split('\n').map((line, i) => {
          // Color-code different parts of JSON
          const colored = line
            .replace(/"([^"]+)":/g, (match, key) => 
              `<span style="color: #7dd3fc">"${key}"</span>:`
            )
            .replace(/: "([^"]*)"/g, (match, value) => 
              `: <span style="color: #a5d6a7">"${value}"</span>`
            )
            .replace(/: (\d+)/g, (match, num) => 
              `: <span style="color: #ffcc80">${num}</span>`
            )
            .replace(/: (true|false)/g, (match, bool) => 
              `: <span style="color: #ce93d8">${bool}</span>`
            )
            .replace(/: (null)/g, (match, n) => 
              `: <span style="color: #ef9a9a">${n}</span>`
            )
          
          return (
            <div key={i} dangerouslySetInnerHTML={{ __html: colored || '&nbsp;' }} />
          )
        })}
      </pre>
    )
  }

  const json = formatJSON(data)
  const lineCount = json.split('\n').length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`rounded-lg border ${borderColor} ${bgColor} overflow-hidden`}
    >
      <div className={`px-4 py-2 border-b ${borderColor} flex items-center justify-between`}>
        <h3 className={`font-semibold ${color}`}>{title}</h3>
        <span className="text-xs text-muted-foreground">{lineCount} lines</span>
      </div>
      <div className="p-4">
        {highlightJSON(json)}
      </div>
    </motion.div>
  )
}