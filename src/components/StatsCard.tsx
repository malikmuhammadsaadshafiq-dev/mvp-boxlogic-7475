'use client'

import { LucideIcon } from 'lucide-react'

export function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  isNegative 
}: { 
  title: string
  value: string
  icon: LucideIcon
  trend: string
  isNegative?: boolean 
}) {
  return (
    <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 hover:border-[var(--border-strong)] transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-[var(--text-secondary)] mb-1">{title}</p>
          <p className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">{value}</p>
        </div>
        <div className="p-2 bg-[var(--bg-base)] rounded-md">
          <Icon className="w-4 h-4 text-[var(--accent)]" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className={`text-xs font-medium ${isNegative ? 'text-[var(--color-warning)]' : 'text-[var(--accent)]'}`}>
          {trend}
        </span>
      </div>
    </div>
  )
}