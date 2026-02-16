'use client'

import { Edit, Trash2, AlertCircle, Package } from 'lucide-react'
import { useState } from 'react'

type Variant = {
  size: string
  sku: string
  cost: number
}

export type InventoryItem = {
  id: string
  name: string
  category: string
  variants: Variant[]
  stock: number
  expirationDate: string
  allergens: string[]
  supplier: string
  unitCost: number
  retailPrice: number
}

export function InventoryCard({ item, onEdit, onDelete }: { 
  item: InventoryItem
  onEdit: () => void
  onDelete: () => void 
}) {
  const [isDeleting, setIsDeleting] = useState(false)
  const isLowStock = item.stock < 10
  const daysUntilExpiry = Math.ceil((new Date(item.expirationDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  const isExpiringSoon = daysUntilExpiry < 30 && daysUntilExpiry > 0
  const isExpired = daysUntilExpiry <= 0
  
  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete()
    }, 300)
  }
  
  return (
    <div className={`bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 hover:border-[var(--border-strong)] transition-all group ${isDeleting ? 'animate-fade-out' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="p-2 bg-[var(--bg-base)] rounded-md shrink-0">
            <Package className="w-4 h-4 text-[var(--accent)]" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-medium text-[var(--text-primary)] truncate">{item.name}</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{item.category} • {item.supplier}</p>
          </div>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button onClick={onEdit} className="p-1.5 hover:bg-[var(--bg-hover)] rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            <Edit className="w-3.5 h-3.5" />
          </button>
          <button onClick={handleDelete} className="p-1.5 hover:bg-[var(--bg-hover)] rounded-md text-[var(--text-secondary)] hover:text-[var(--color-error)] transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-secondary)]">Stock</span>
          <span className={`font-medium font-variant-numeric tabular-nums flex items-center gap-1 ${isLowStock ? 'text-[var(--color-warning)]' : 'text-[var(--text-primary)]'}`}>
            {item.stock} units
            {isLowStock && <AlertCircle className="w-3 h-3" />}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-secondary)]">Expires</span>
          <span className={`font-medium font-variant-numeric tabular-nums ${isExpired ? 'text-[var(--color-error)]' : isExpiringSoon ? 'text-[var(--color-warning)]' : 'text-[var(--text-primary)]'}`}>
            {item.expirationDate}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-secondary)]">Unit Cost</span>
          <span className="font-medium text-[var(--text-primary)] font-variant-numeric tabular-nums">${item.unitCost.toFixed(2)}</span>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-secondary)]">Retail</span>
          <span className="font-medium text-[var(--accent)] font-variant-numeric tabular-nums">${item.retailPrice.toFixed(2)}</span>
        </div>
        
        {item.allergens.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3 pt-2 border-t border-[var(--border-default)]">
            {item.allergens.slice(0, 3).map(allergen => (
              <span key={allergen} className="px-1.5 py-0.5 bg-[var(--color-error)]/10 text-[var(--color-error)] text-[10px] rounded">
                {allergen}
              </span>
            ))}
            {item.allergens.length > 3 && (
              <span className="px-1.5 py-0.5 text-[var(--text-tertiary)] text-[10px]">+{item.allergens.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}