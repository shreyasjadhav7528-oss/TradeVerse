import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'outline'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: "bg-blue-600/20 text-blue-400 border-blue-600/30",
    success: "bg-green-600/20 text-green-400 border-green-600/30",
    warning: "bg-yellow-600/20 text-yellow-400 border-yellow-600/30",
    danger: "bg-red-600/20 text-red-400 border-red-600/30",
    outline: "border-gray-700 text-gray-300"
  }
  
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
