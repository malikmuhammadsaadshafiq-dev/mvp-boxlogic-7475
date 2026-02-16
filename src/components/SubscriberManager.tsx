'use client'

import { useState } from 'react'
import { Users, Plus, Trash2, Mail, AlertCircle } from 'lucide-react'
import { cn, generateId } from '@/lib/utils'

interface Subscriber {
  id: string
  name: string
  email: string
  subscriptionTier: 'Basic' | 'Premium'
  dietaryRestrictions: string[]
  preferences: string[]
  createdAt: string
}

interface SubscriberManagerProps {
  subscribers: Subscriber[]
  setSubscribers: (subscribers: Subscriber[]) => void
  setToast: (toast: { message: string; type: 'success' | 'error' }) => void
}

const DIETARY_OPTIONS = ['Vegan', 'Vegetarian', 'Gluten-Free', 'Nut-Free', 'Dairy-Free', 'Soy-Free', 'Keto', 'Paleo']
const PREFERENCE_OPTIONS = ['Coffee', 'Tea', 'Chocolate', 'Dried Fruit', 'Nuts', 'Honey', 'Crackers', 'Jam']

export function SubscriberManager({ subscribers, setSubscribers, setToast }: SubscriberManagerProps) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subscriptionTier: 'Basic' as const,
    dietaryRestrictions: [] as string[],
    preferences: [] as string[]
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const newSubscriber: Subscriber = {
      id: generateId(),
      ...formData,
      createdAt: new Date().toISOString()
    }

    setSubscribers([...subscribers, newSubscriber])
    setToast({ message: 'Subscriber added successfully', type: 'success' })
    setFormData({ name: '', email: '', subscriptionTier: 'Basic', dietaryRestrictions: [], preferences: [] })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setSubscribers(subscribers.filter(s => s.id !== id))
      setDeletingId(null)
      setToast({ message: 'Subscriber removed', type: 'success' })
    }, 300)
  }

  const toggleDietary = (restriction: string) => {
    setFormData(prev => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(restriction)
        ? prev.dietaryRestrictions.filter(r => r !== restriction)
        : [...prev.dietaryRestrictions, restriction]
    }))
  }

  const togglePreference = (pref: string) => {
    setFormData(prev => ({
      ...prev,
      preferences: prev.preferences.includes(pref)
        ? prev.preferences.filter(p => p !== pref)
        : [...prev.preferences, pref]
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif font-medium text-text-primary">Subscribers</h2>
          <p className="text-text-secondary text-sm mt-1">Manage customer preferences and dietary restrictions</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Subscriber
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-bg-raised border border-border-default rounded-md p-6 space-y-4 fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Sarah Chen"
                className={cn('input-field w-full', errors.name && 'input-error')}
              />
              {errors.name && (
                <p className="text-error text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.name}
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g., sarah@example.com"
                className={cn('input-field w-full', errors.email && 'input-error')}
              />
              {errors.email && (
                <p className="text-error text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Subscription Tier</label>
            <select
              value={formData.subscriptionTier}
              onChange={(e) => setFormData({ ...formData, subscriptionTier: e.target.value as 'Basic' | 'Premium' })}
              className="input-field w-full md:w-1/2"
            >
              <option value="Basic">Basic Box ($29/month)</option>
              <option value="Premium">Premium Box ($59/month)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Dietary Restrictions</label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map((restriction) => (
                <button
                  key={restriction}
                  type="button"
                  onClick={() => toggleDietary(restriction)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-md border transition-colors',
                    formData.dietaryRestrictions.includes(restriction)
                      ? 'bg-accent text-white border-accent'
                      : 'bg-transparent border-border-default text-text-secondary hover:border-border-strong'
                  )}
                >
                  {restriction}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Product Preferences</label>
            <div className="flex flex-wrap gap-2">
              {PREFERENCE_OPTIONS.map((pref) => (
                <button
                  key={pref}
                  type="button"
                  onClick={() => togglePreference(pref)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-md border transition-colors',
                    formData.preferences.includes(pref)
                      ? 'bg-accent text-white border-accent'
                      : 'bg-transparent border-border-default text-text-secondary hover:border-border-strong'
                  )}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary">Save Subscriber</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      {subscribers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center border border-border-default rounded-md bg-bg-raised">
          <Users className="w-12 h-12 text-text-tertiary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-1">No subscribers yet</h3>
          <p className="text-text-secondary text-sm mb-4">Add your first subscriber to track their preferences</p>
          <button onClick={() => setShowForm(true)} className="btn-primary">Add Subscriber</button>
        </div>
      ) : (
        <div className="space-y-3">
          {subscribers.map((subscriber) => (
            <div
              key={subscriber.id}
              className={cn(
                'group flex flex-col md:flex-row md:items-center justify-between p-4 bg-bg-raised border border-border-default rounded-md transition-all duration-300',
                deletingId === subscriber.id && 'opacity-0 scale-95',
                'hover:border-border-strong'
              )}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 md:mb-0">
                  <h3 className="font-medium text-text-primary">{subscriber.name}</h3>
                  <span className={cn(
                    'text-xs px-2 py-0.5 rounded-full',
                    subscriber.subscriptionTier === 'Premium' ? 'bg-accent/10 text-accent' : 'bg-bg-base text-text-secondary'
                  )}>
                    {subscriber.subscriptionTier}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-text-secondary mb-3 md:mb-0">
                  <Mail className="w-3.5 h-3.5" />
                  {subscriber.email}
                </div>

                {(subscriber.dietaryRestrictions.length > 0 || subscriber.preferences.length > 0) && (
                  <div className="flex flex-wrap gap-2 mt-2 md:mt-1">
                    {subscriber.dietaryRestrictions.map((restriction) => (
                      <span key={restriction} className="text-xs px-2 py-0.5 bg-error/10 text-error rounded">{restriction}</span>
                    ))}
                    {subscriber.preferences.map((pref) => (
                      <span key={pref} className="text-xs px-2 py-0.5 bg-bg-base border border-border-default text-text-secondary rounded">{pref}</span>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleDelete(subscriber.id)}
                className="mt-4 md:mt-0 p-2 text-text-tertiary hover:text-error transition-colors self-start md:self-auto"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}