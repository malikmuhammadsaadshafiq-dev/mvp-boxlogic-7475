'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

const DIETARY_OPTIONS = [
  'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 
  'Nut-Free', 'Soy-Free', 'Keto', 'Paleo', 'Halal', 'Kosher'
]

export type Subscriber = {
  id: string
  name: string
  email: string
  dietaryRestrictions: string[]
  preferences: string
  subscriptionDate: string
}

export function SubscriberForm({ onSubmit, onClose }: { 
  onSubmit: (data: Subscriber) => void
  onClose: () => void 
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dietaryRestrictions: [] as string[],
    preferences: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.email.includes('@')) newErrors.email = 'Valid email required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSubmit({
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        subscriptionDate: new Date().toISOString().split('T')[0]
      })
    }
  }
  
  const toggleDietary = (restriction: string) => {
    setFormData(prev => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(restriction)
        ? prev.dietaryRestrictions.filter(r => r !== restriction)
        : [...prev.dietaryRestrictions, restriction]
    }))
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-lg w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-[var(--text-primary)]">Add Subscriber</h2>
          <button onClick={onClose} className="p-1 hover:bg-[var(--bg-hover)] rounded-md transition-colors">
            <X className="w-4 h-4 text-[var(--text-secondary)]" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Full Name</label>
            <input
              type="text"
              placeholder="e.g., Sarah Chen"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.name ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
            />
            {errors.name && <p className="text-xs text-[var(--color-error)] mt-1">{errors.name}</p>}
          </div>
          
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Email Address</label>
            <input
              type="email"
              placeholder="e.g., sarah@company.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] outline-none transition-colors ${errors.email ? 'border-[var(--color-error)]' : 'border-[var(--border-default)]'}`}
            />
            {errors.email && <p className="text-xs text-[var(--color-error)] mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-2">Dietary Restrictions</label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleDietary(option)}
                  className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${formData.dietaryRestrictions.includes(option) ? 'bg-[var(--accent)]/10 border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Preferences (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Loves dark chocolate, prefers tea over coffee"
              value={formData.preferences}
              onChange={(e) => setFormData({...formData, preferences: e.target.value})}
              className="w-full h-9 px-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] outline-none transition-colors"
            />
          </div>
          
          <div className="flex gap-3 pt-4">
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
              Add Subscriber
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}