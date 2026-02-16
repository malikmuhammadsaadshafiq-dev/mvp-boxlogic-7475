'use client'

import { useState } from 'react'
import { Package, Search, Filter, Trash2, Edit, Clock, Plus } from 'lucide-react'
import { cn, formatCurrency, calculateDaysUntilExpiry } from '@/lib/utils'

interface Variant {
  name: string
  sku: string
  stock: number
}

interface InventoryItem {
  id: string
  name: string
  category: string
  variants: Variant[]
  expirationDate: string
  allergens: string[]
  costPrice: number
  sellingPrice: number
  dietaryTags: string[]
}

interface InventoryListProps {
  items: InventoryItem[]
  onDelete: (id: string) => void
  onEdit: (item: InventoryItem) => void
  onAdd: () => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  sortBy: string
  setSortBy: (sort: string) => void
  loading: boolean
}

export function InventoryList({ 
  items, 
  onDelete, 
  onEdit, 
  onAdd,
  searchQuery, 
  setSearchQuery,
  sortBy,
  setSortBy,
  loading 
}: InventoryListProps) {
  const [filterAllergen, setFilterAllergen] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      onDelete(id)
      setDeletingId(null)
    }, 300)
  }

  const filteredItems = items
    .filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesAllergen = !filterAllergen || item.allergens.includes(filterAllergen)
      return matchesSearch && matchesAllergen
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'expiry') return new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime()
      if (sortBy === 'stock') {
        const aStock = a.variants.reduce((sum, v) => sum + v.stock, 0)
        const bStock = b.variants.reduce((sum, v) => sum + v.stock, 0)
        return bStock - aStock
      }
      return 0
    })

  const allAllergens = Array.from(new Set(items.flatMap(i => i.allergens)))

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 skeleton" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search products, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field w-full pl-10"
          />
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'btn-secondary flex items-center gap-2',
              showFilters && 'bg-bg-hover'
            )}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field py-0"
          >
            <option value="name">Sort by Name</option>
            <option value="expiry">Sort by Expiry</option>
            <option value="stock">Sort by Stock</option>
          </select>

          <button onClick={onAdd} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="flex flex-wrap gap-3 p-4 bg-bg-raised border border-border-default rounded-md fade-in">
          <select
            value={filterAllergen}
            onChange={(e) => setFilterAllergen(e.target.value)}
            className="input-field py-0 w-full sm:w-auto"
          >
            <option value="">All Allergens</option>
            {allAllergens.map(allergen => (
              <option key={allergen} value={allergen}>{allergen}</option>
            ))}
          </select>
          
          <button
            onClick={() => {
              setFilterAllergen('')
              setSearchQuery('')
            }}
            className="btn-ghost text-sm h-9 px-3"
          >
            Clear filters
          </button>
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center border border-border-default rounded-md bg-bg-raised">
          <Package className="w-12 h-12 text-text-tertiary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-1">No items found</h3>
          <p className="text-text-secondary text-sm mb-4">Add your first product to get started</p>
          <button className="btn-primary flex items-center gap-2" onClick={onAdd}>
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const totalStock = item.variants.reduce((sum, v) => sum + v.stock, 0)
            const daysUntilExpiry = calculateDaysUntilExpiry(item.expirationDate)
            const isExpiringSoon = daysUntilExpiry < 30
            const isLowStock = totalStock < 20
            
            return (
              <div
                key={item.id}
                className={cn(
                  'group relative bg-bg-raised border border-border-default rounded-md p-4 transition-all duration-300',
                  deletingId === item.id && 'opacity-0 scale-95',
                  'hover:border-border-strong'
                )}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-medium text-text-primary font-serif text-lg leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-sm text-text-secondary mt-0.5">{item.category}</p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 text-text-tertiary hover:text-text-primary transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 text-text-tertiary hover:text-error transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {item.variants.map((variant) => (
                      <div key={variant.sku} className="text-xs px-2 py-1 bg-bg-base border border-border-default rounded">
                        {variant.name}: {variant.stock}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5">
                      <Clock className={cn('w-4 h-4', isExpiringSoon ? 'text-warning' : 'text-text-tertiary')} />
                      <span className={cn(isExpiringSoon && 'text-warning font-medium')}>
                        {daysUntilExpiry < 0 ? 'Expired' : `${daysUntilExpiry}d left`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={cn('text-text-secondary', isLowStock && 'text-error font-medium')}>
                        {totalStock} in stock
                      </span>
                    </div>
                  </div>

                  {item.allergens.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.allergens.map(allergen => (
                        <span key={allergen} className="text-xs px-1.5 py-0.5 bg-error/10 text-error rounded">
                          {allergen}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-3 border-t border-border-default">
                    <div className="text-sm">
                      <span className="text-text-tertiary">Cost:</span>{' '}
                      <span className="font-medium">{formatCurrency(item.costPrice)}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-text-tertiary">Price:</span>{' '}
                      <span className="font-medium">{formatCurrency(item.sellingPrice)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}