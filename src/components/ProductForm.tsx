'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export type InventoryItem = {
  id: string
  name: string
  category: string
  variants: { size: string; sku: string; cost: number }[]
  stock: number
  expirationDate: string
  allergens: string[]
  supplier: string
  unitCost: number
  retailPrice: number
}

const ALLERGEN_OPTIONS = ['Dairy', 'Gluten', 'Soy', 'Tree Nuts', 'Peanuts', 'Eggs', 'Shellfish', 'Fish', 'Sesame', 'Sulfites']
const CATEGORIES = ['Beverages', 'Snacks', 'Pantry', 'Fresh', 'Frozen', 'Bakery', 'Supplements']

export function ProductForm({ 
  item, 
  onSubmit, 
  onClose 
}: { 
  item?: InventoryItem | null
  onSubmit: (data: InventoryItem) => void
  onClose: () => void 
}) {
  const [formData, setFormData] = useState<InventoryItem>({
    id: '',
    name: '',
    category: '',
    variants: [{ size: '', sku: '', cost: 0 }],
    stock: 0,
    expirationDate: '',
    allergens: [],
    supplier: '',
    unitCost: 0,
    retailPrice: 0
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  useEffect(() => {
    if (item) {
      setFormData(item)
    }
  }, [item])
  
  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Product name is required'
    if (!formData.category) newErrors.category = 'Category is required'
    if (!formData.supplier.trim()) newErrors.supplier = 'Supplier is required'
    if (formData.stock < 0) newErrors.stock = 'Stock cannot be negative'
    if (!formData.expirationDate) newErrors.expirationDate = 'Expiration date is required'
    if (formData.unitCost <= 0) newErrors.unitCost = 'Unit cost must be greater than 0'
    if (formData.retailPrice <= 0) newErrors.retailPrice = 'Retail price must be greater than 0'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSubmit({
        ...formData,
        id: item?.id || Math.random().toString(36).substr(2, 9)
      })
    }
  }
  
  const toggleAllergen = (allergen: string) => {
    setFormData(prev => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter(a => a !== allergen)
        : [...prev.allergens, allergen]
    }))
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-[var(--border-default)]">
          <h2 className="text-lg font-medium text-[var(--text-primary)]">
            {item ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-[var(--bg-hover)] rounded-md transition-colors">
            <X className="w-4 h-4 text-[var(--text-secondary)]" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Product Name</label>
              <input
                type="text"
                placeholder="e.g., Organic Matcha Powder"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.name ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
              />
              {errors.name && <p className="text-xs text-[var(--color-error)] mt-1">{errors.name}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.category ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
              >
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="text-xs text-[var(--color-error)] mt-1">{errors.category}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Supplier</label>
              <input
                type="text"
                placeholder="e.g., Kyoto Farms"
                value={formData.supplier}
                onChange={(e) => setFormData({...formData, supplier: e.target.value})}
                className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.supplier ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
              />
              {errors.supplier && <p className="text-xs text-[var(--color-error)] mt-1">{errors.supplier}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Stock Quantity</label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value) || 0})}
                className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.stock ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Expiration Date</label>
              <input
                type="date"
                value={formData.expirationDate}
                onChange={(e) => setFormData({...formData, expirationDate: e.target.value})}
                className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.expirationDate ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
              />
              {errors.expirationDate && <p className="text-xs text-[var(--color-error)] mt-1">{errors.expirationDate}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Unit Cost ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={formData.unitCost}
                onChange={(e) => setFormData({...formData, unitCost: parseFloat(e.target.value) || 0})}
                className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.unitCost ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Retail Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={formData.retailPrice}
                onChange={(e) => setFormData({...formData, retailPrice: parseFloat(e.target.value) || 0})}
                className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.retailPrice ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-2">Allergens</label>
            <div className="flex flex-wrap gap-2">
              {ALLERGEN_OPTIONS.map(allergen => (
                <button
                  key={allergen}
                  type="button"
                  onClick={() => toggleAllergen(allergen)}
                  className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${formData.allergens.includes(allergen) ? 'bg-[var(--color-error)]/10 border-[var(--color-error)] text-[var(--color-error)]' : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}`}
                >
                  {allergen}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-[var(--border-default)]">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-9 border border-[var(--border-default)] text-[var(--text-secondary)] text-sm font-medium rounded-md hover:bg-[var(--bg-hover)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-9 bg-[var(--accent)] text-black text-sm font-medium rounded-md hover:bg-[var(--accent-hover)] transition-colors"
            >
              {item ? 'Update Product' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}