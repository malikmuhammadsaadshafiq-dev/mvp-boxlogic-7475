'use client'

import { useState, useEffect } from 'react'
import { InventoryCard, InventoryItem } from '@/components/InventoryCard'
import { ProductForm } from '@/components/ProductForm'
import { SubscriberForm, Subscriber } from '@/components/SubscriberForm'
import { Toast } from '@/components/Toast'
import { StatsCard } from '@/components/StatsCard'
import { Package, Users, Settings, Search, Plus, Filter, ArrowUpDown, TrendingUp, DollarSign, AlertCircle, Calculator, Download, UserPlus, Trash2 } from 'lucide-react'

type ToastType = {
  id: string
  message: string
  type: 'success' | 'error'
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'subscribers' | 'dashboard' | 'settings'>('inventory')
  const [items, setItems] = useState<InventoryItem[]>([])
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'stock' | 'profit'>('date')
  const [allergenFilter, setAllergenFilter] = useState<string>('')
  const [expiryFilter, setExpiryFilter] = useState<'all' | 'expired' | 'expiring' | 'fresh'>('all')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<ToastType | null>(null)
  const [userName, setUserName] = useState('Alex Morgan')
  const [isDarkMode, setIsDarkMode] = useState(true)
  
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)
  const [showSubscriberForm, setShowSubscriberForm] = useState(false)
  
  const [boxBuilderItems, setBoxBuilderItems] = useState<string[]>([])
  const [shippingCost, setShippingCost] = useState(5.00)
  const [boxPrice, setBoxPrice] = useState(49.99)
  
  const initialItems: InventoryItem[] = [
    { id: '1', name: 'Organic Matcha Powder - Ceremonial Grade', category: 'Beverages', variants: [{ size: '30g', sku: 'MAT-001', cost: 12.50 }], stock: 45, expirationDate: '2024-08-15', allergens: [], supplier: 'Kyoto Farms', unitCost: 12.50, retailPrice: 28.00 },
    { id: '2', name: 'Single Origin Ethiopia Coffee', category: 'Beverages', variants: [{ size: '250g', sku: 'COF-001', cost: 8.00 }], stock: 32, expirationDate: '2024-09-20', allergens: [], supplier: 'Blue Bottle Co', unitCost: 8.00, retailPrice: 18.00 },
    { id: '3', name: 'Dark Chocolate Truffles 70% Cacao', category: 'Snacks', variants: [{ size: '12pc', sku: 'CHO-001', cost: 6.50 }], stock: 8, expirationDate: '2024-07-30', allergens: ['Dairy', 'Soy'], supplier: 'Valrhona', unitCost: 6.50, retailPrice: 15.00 },
    { id: '4', name: 'Dried Mango Slices Organic', category: 'Snacks', variants: [{ size: '100g', sku: 'MAN-001', cost: 3.20 }], stock: 56, expirationDate: '2024-12-10', allergens: ['Sulfites'], supplier: 'Tropical Harvest', unitCost: 3.20, retailPrice: 7.99 },
    { id: '5', name: 'Artisan Granola Honey Almond', category: 'Pantry', variants: [{ size: '500g', sku: 'GRA-001', cost: 4.80 }], stock: 23, expirationDate: '2024-10-05', allergens: ['Gluten', 'Tree Nuts'], supplier: 'Early Bird Foods', unitCost: 4.80, retailPrice: 11.50 },
    { id: '6', name: 'Cold Brew Concentrate Black', category: 'Beverages', variants: [{ size: '32oz', sku: 'CBD-001', cost: 7.00 }], stock: 5, expirationDate: '2024-06-15', allergens: [], supplier: 'Stumptown', unitCost: 7.00, retailPrice: 16.00 },
    { id: '7', name: 'Gluten-Free Crackers Rosemary', category: 'Pantry', variants: [{ size: '150g', sku: 'CRK-001', cost: 3.50 }], stock: 41, expirationDate: '2024-11-20', allergens: [], supplier: 'Simple Mills', unitCost: 3.50, retailPrice: 8.99 },
    { id: '8', name: 'Spicy Honey Infused Chili', category: 'Pantry', variants: [{ size: '8oz', sku: 'HON-001', cost: 5.00 }], stock: 19, expirationDate: '2025-01-30', allergens: [], supplier: 'Mikes Hot Honey', unitCost: 5.00, retailPrice: 12.00 },
    { id: '9', name: 'Oat Milk Barista Blend', category: 'Beverages', variants: [{ size: '1L', sku: 'OAT-001', cost: 2.50 }], stock: 67, expirationDate: '2024-08-30', allergens: ['Gluten'], supplier: 'Oatly', unitCost: 2.50, retailPrice: 5.50 },
    { id: '10', name: 'Turmeric Ginger Shots', category: 'Supplements', variants: [{ size: '6pk', sku: 'SHO-001', cost: 8.00 }], stock: 12, expirationDate: '2024-07-10', allergens: [], supplier: 'Vive Organic', unitCost: 8.00, retailPrice: 19.99 },
    { id: '11', name: 'Dark Chocolate Espresso Beans', category: 'Snacks', variants: [{ size: '200g', sku: 'ESP-001', cost: 5.50 }], stock: 29, expirationDate: '2024-09-15', allergens: ['Dairy', 'Soy'], supplier: 'Chocovivo', unitCost: 5.50, retailPrice: 13.00 },
    { id: '12', name: 'Coconut Chips Toasted Sea Salt', category: 'Snacks', variants: [{ size: '80g', sku: 'COC-001', cost: 2.80 }], stock: 38, expirationDate: '2024-12-01', allergens: ['Tree Nuts'], supplier: 'Dang Foods', unitCost: 2.80, retailPrice: 6.50 }
  ]
  
  const initialSubscribers: Subscriber[] = [
    { id: '1', name: 'Sarah Chen', email: 'sarah.chen@email.com', dietaryRestrictions: ['Vegan', 'Gluten-Free'], preferences: 'Loves matcha and dark chocolate', subscriptionDate: '2024-03-15' },
    { id: '2', name: 'Marcus Johnson', email: 'marc.j@email.com', dietaryRestrictions: ['Nut-Free', 'Dairy-Free'], preferences: 'Prefers coffee over tea', subscriptionDate: '2024-03-18' },
    { id: '3', name: 'Emily Rodriguez', email: 'emily.r@email.com', dietaryRestrictions: [], preferences: 'No restrictions, adventurous eater', subscriptionDate: '2024-03-20' },
    { id: '4', name: 'David Park', email: 'david.park@email.com', dietaryRestrictions: ['Keto', 'Gluten-Free'], preferences: 'Low sugar preferences', subscriptionDate: '2024-03-22' }
  ]
  
  useEffect(() => {
    const savedItems = localStorage.getItem('boxlogic-items')
    const savedSubscribers = localStorage.getItem('boxlogic-subscribers')
    const savedUser = localStorage.getItem('boxlogic-user')
    
    if (savedItems) {
      setItems(JSON.parse(savedItems))
    } else {
      setItems(initialItems)
    }
    
    if (savedSubscribers) {
      setSubscribers(JSON.parse(savedSubscribers))
    } else {
      setSubscribers(initialSubscribers)
    }
    
    if (savedUser) setUserName(savedUser)
    
    setTimeout(() => setLoading(false), 800)
  }, [])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('boxlogic-items', JSON.stringify(items))
    }
  }, [items, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('boxlogic-subscribers', JSON.stringify(subscribers))
    }
  }, [subscribers, loading])
  
  useEffect(() => {
    localStorage.setItem('boxlogic-user', userName)
  }, [userName])
  
  const showToastMessage = (message: string, type: 'success' | 'error') => {
    const id = Math.random().toString(36).substr(2, 9)
    setToast({ id, message, type })
    setTimeout(() => setToast(null), 3000)
  }
  
  const addItem = (item: InventoryItem) => {
    setItems([...items, item])
    setShowAddForm(false)
    showToastMessage('Product added successfully', 'success')
  }
  
  const updateItem = (updatedItem: InventoryItem) => {
    setItems(items.map(i => i.id === updatedItem.id ? updatedItem : i))
    setEditingItem(null)
    showToastMessage('Product updated successfully', 'success')
  }
  
  const deleteItem = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    showToastMessage('Product deleted', 'success')
  }
  
  const addSubscriber = (subscriber: Subscriber) => {
    setSubscribers([...subscribers, subscriber])
    setShowSubscriberForm(false)
    showToastMessage('Subscriber added successfully', 'success')
  }
  
  const deleteSubscriber = (id: string) => {
    setSubscribers(subscribers.filter(s => s.id !== id))
    showToastMessage('Subscriber removed', 'success')
  }
  
  const exportData = () => {
    const data = { items, subscribers, exportedAt: new Date().toISOString() }
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
    showToastMessage('Data copied to clipboard', 'success')
  }
  
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesAllergen = !allergenFilter || item.allergens.includes(allergenFilter)
    
    const daysUntilExpiry = Math.ceil((new Date(item.expirationDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    const matchesExpiry = expiryFilter === 'all' ? true :
                         expiryFilter === 'expired' ? daysUntilExpiry <= 0 :
                         expiryFilter === 'expiring' ? daysUntilExpiry > 0 && daysUntilExpiry < 30 :
                         daysUntilExpiry >= 30
    
    return matchesSearch && matchesAllergen && matchesExpiry
  }).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    if (sortBy === 'date') return new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime()
    if (sortBy === 'stock') return b.stock - a.stock
    if (sortBy === 'profit') return (b.retailPrice - b.unitCost) - (a.retailPrice - a.unitCost)
    return 0
  })
  
  const totalInventoryValue = items.reduce((sum, item) => sum + (item.unitCost * item.stock), 0)
  const lowStockItems = items.filter(i => i.stock < 10).length
  const expiringSoon = items.filter(i => {
    const days = Math.ceil((new Date(i.expirationDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    return days < 30 && days > 0
  }).length
  const expiredItems = items.filter(i => new Date(i.expirationDate) < new Date()).length
  
  const boxCost = boxBuilderItems.reduce((sum, id) => {
    const item = items.find(i => i.id === id)
    return sum + (item?.unitCost || 0)
  }, 0)
  const boxRetail = boxBuilderItems.reduce((sum, id) => {
    const item = items.find(i => i.id === id)
    return sum + (item?.retailPrice || 0)
  }, 0)
  const totalCost = boxCost + shippingCost
  const profit = boxPrice - totalCost
  const profitMargin = boxPrice > 0 ? (profit / boxPrice) * 100 : 0
  
  const toggleBoxItem = (id: string) => {
    setBoxBuilderItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }
  
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <nav className="sticky top-0 z-50 h-12 bg-[var(--bg-raised)] border-b border-[var(--border-default)] flex items-center px-4">
        <div className="flex items-center gap-2 mr-8">
          <Package className="w-5 h-5 text-[var(--accent)]" />
          <span className="font-semibold text-sm tracking-tight">BoxLogic</span>
        </div>
        <div className="flex gap-1">
          {(['inventory', 'subscribers', 'dashboard', 'settings'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`h-8 px-3 rounded-md text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </nav>
      
      <main className="max-w-6xl mx-auto p-6">
        {activeTab === 'inventory' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
                  <input
                    type="text"
                    placeholder="Search products, suppliers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-9 pl-9 pr-4 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                </div>
                <select
                  value={allergenFilter}
                  onChange={(e) => setAllergenFilter(e.target.value)}
                  className="h-9 px-3 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                >
                  <option value="">All Allergens</option>
                  <option value="Dairy">Dairy</option>
                  <option value="Gluten">Gluten</option>
                  <option value="Soy">Soy</option>
                  <option value="Tree Nuts">Tree Nuts</option>
                  <option value="Peanuts">Peanuts</option>
                </select>
                <select
                  value={expiryFilter}
                  onChange={(e) => setExpiryFilter(e.target.value as any)}
                  className="h-9 px-3 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                >
                  <option value="all">All Dates</option>
                  <option value="expired">Expired</option>
                  <option value="expiring">Expiring Soon</option>
                  <option value="fresh">Fresh</option>
                </select>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="h-9 px-3 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                >
                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                  <option value="stock">Sort by Stock</option>
                  <option value="profit">Sort by Profit</option>
                </select>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="h-9 px-4 bg-[var(--accent)] text-black font-medium text-sm rounded-md hover:bg-[var(--accent-hover)] transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>
            </div>
            
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-48 bg-[var(--bg-raised)] rounded-lg animate-pulse" />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <Package className="w-12 h-12 text-[var(--text-tertiary)] mb-4" />
                <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">No inventory items found</h3>
                <p className="text-sm text-[var(--text-secondary)] mb-6">Add your first product to get started with BoxLogic</p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="h-9 px-4 bg-[var(--accent)] text-black font-medium text-sm rounded-md hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Add Product
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                  <InventoryCard
                    key={item.id}
                    item={item}
                    onEdit={() => setEditingItem(item)}
                    onDelete={() => deleteItem(item.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'subscribers' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-[var(--text-primary)]">Subscriber Management</h2>
              <button
                onClick={() => setShowSubscriberForm(true)}
                className="h-9 px-4 bg-[var(--accent)] text-black font-medium text-sm rounded-md hover:bg-[var(--accent-hover)] transition-colors flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                Add Subscriber
              </button>
            </div>
            
            {subscribers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <Users className="w-12 h-12 text-[var(--text-tertiary)] mb-4" />
                <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">No subscribers yet</h3>
                <p className="text-sm text-[var(--text-secondary)] mb-6">Add subscribers to track dietary preferences and personalize boxes</p>
              </div>
            ) : (
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border-default)]">
                      <th className="text-left text-xs font-medium text-[var(--text-secondary)] px-4 py-3">Name</th>
                      <th className="text-left text-xs font-medium text-[var(--text-secondary)] px-4 py-3">Email</th>
                      <th className="text-left text-xs font-medium text-[var(--text-secondary)] px-4 py-3">Dietary Restrictions</th>
                      <th className="text-left text-xs font-medium text-[var(--text-secondary)] px-4 py-3">Date</th>
                      <th className="text-right text-xs font-medium text-[var(--text-secondary)] px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.map(sub => (
                      <tr key={sub.id} className="border-b border-[var(--border-default)] last:border-0 hover:bg-[var(--bg-hover)] transition-colors">
                        <td className="px-4 py-3 text-sm text-[var(--text-primary)]">{sub.name}</td>
                        <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{sub.email}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {sub.dietaryRestrictions.length === 0 ? (
                              <span className="text-xs text-[var(--text-tertiary)]">None</span>
                            ) : (
                              sub.dietaryRestrictions.map(r => (
                                <span key={r} className="px-2 py-0.5 bg-[var(--accent)]/10 text-[var(--accent)] text-xs rounded">{r}</span>
                              ))
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{sub.subscriptionDate}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => deleteSubscriber(sub.id)}
                            className="p-1.5 hover:bg-[var(--color-error)]/10 rounded-md text-[var(--text-secondary)] hover:text-[var(--color-error)] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard title="Inventory Value" value={`$${totalInventoryValue.toFixed(2)}`} icon={DollarSign} trend={`${items.length} products`} />
              <StatsCard title="Active Subscribers" value={subscribers.length.toString()} icon={Users} trend="+2 this week" />
              <StatsCard title="Low Stock Alerts" value={lowStockItems.toString()} icon={AlertCircle} trend="Needs attention" isNegative={lowStockItems > 0} />
              <StatsCard title="Expiring Soon" value={expiringSoon.toString()} icon={TrendingUp} trend="Within 30 days" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Calculator className="w-5 h-5 text-[var(--accent)]" />
                  <h3 className="text-sm font-medium text-[var(--text-primary)]">Box Profit Calculator</h3>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[var(--text-secondary)] mb-1.5">Box Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={boxPrice}
                        onChange={(e) => setBoxPrice(parseFloat(e.target.value) || 0)}
                        className="w-full h-9 px-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[var(--text-secondary)] mb-1.5">Shipping Cost ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={shippingCost}
                        onChange={(e) => setShippingCost(parseFloat(e.target.value) || 0)}
                        className="w-full h-9 px-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs text-[var(--text-secondary)] mb-2">Select Items for Box</label>
                    <div className="max-h-48 overflow-y-auto space-y-2 border border-[var(--border-default)] rounded-md p-2">
                      {items.map(item => (
                        <label key={item.id} className="flex items-center gap-2 p-2 hover:bg-[var(--bg-hover)] rounded cursor-pointer">
                          <input
                            type="checkbox"
                            checked={boxBuilderItems.includes(item.id)}
                            onChange={() => toggleBoxItem(item.id)}
                            className="rounded border-[var(--border-default)]"
                          />
                          <span className="text-sm text-[var(--text-primary)] flex-1">{item.name}</span>
                          <span className="text-xs text-[var(--text-secondary)]">${item.unitCost.toFixed(2)}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-[var(--border-default)] pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Items Cost:</span>
                    <span className="text-[var(--text-primary)] font-medium">${boxCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Shipping:</span>
                    <span className="text-[var(--text-primary)] font-medium">${shippingCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Total Cost:</span>
                    <span className="text-[var(--text-primary)] font-medium">${totalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-[var(--border-default)]">
                    <span className="text-[var(--text-secondary)]">Profit:</span>
                    <span className={`font-semibold ${profit >= 0 ? 'text-[var(--accent)]' : 'text-[var(--color-error)]'}`}>
                      ${profit.toFixed(2)} ({profitMargin.toFixed(1)}%)
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <h3 className="text-sm font-medium text-[var(--text-primary)] mb-4">Inventory Alerts</h3>
                <div className="space-y-3">
                  {expiredItems > 0 && (
                    <div className="flex items-center gap-3 p-3 bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 rounded-md">
                      <AlertCircle className="w-4 h-4 text-[var(--color-error)]" />
                      <div className="flex-1">
                        <p className="text-sm text-[var(--text-primary)]">{expiredItems} items expired</p>
                        <p className="text-xs text-[var(--text-secondary)]">Remove from inventory immediately</p>
                      </div>
                    </div>
                  )}
                  {lowStockItems > 0 && (
                    <div className="flex items-center gap-3 p-3 bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/20 rounded-md">
                      <AlertCircle className="w-4 h-4 text-[var(--color-warning)]" />
                      <div className="flex-1">
                        <p className="text-sm text-[var(--text-primary)]">{lowStockItems} items low stock</p>
                        <p className="text-xs text-[var(--text-secondary)]">Reorder to avoid stockouts</p>
                      </div>
                    </div>
                  )}
                  {expiringSoon > 0 && (
                    <div className="flex items-center gap-3 p-3 bg-[var(--accent)]/10 border border-[var(--accent)]/20 rounded-md">
                      <TrendingUp className="w-4 h-4 text-[var(--accent)]" />
                      <div className="flex-1">
                        <p className="text-sm text-[var(--text-primary)]">{expiringSoon} items expiring soon</p>
                        <p className="text-xs text-[var(--text-secondary)]">Prioritize in next boxes</p>
                      </div>
                    </div>
                  )}
                  {expiredItems === 0 && lowStockItems === 0 && expiringSoon === 0 && (
                    <p className="text-sm text-[var(--text-secondary)] text-center py-8">No alerts at this time</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
              <h3 className="text-sm font-medium text-[var(--text-primary)] mb-6">Profile Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full h-9 px-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none transition-colors"
                  />
                </div>
                <div className="flex items-center justify-between py-3 border-t border-[var(--border-default)]">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">Dark Mode</p>
                    <p className="text-xs text-[var(--text-secondary)]">Toggle interface theme</p>
                  </div>
                  <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${isDarkMode ? 'bg-[var(--accent)]' : 'bg-[var(--border-default)]'}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${isDarkMode ? 'left-6' : 'left-1'}`} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
              <h3 className="text-sm font-medium text-[var(--text-primary)] mb-4">Data Management</h3>
              <button
                onClick={exportData}
                className="h-9 px-4 border border-[var(--border-default)] text-[var(--text-primary)] text-sm font-medium rounded-md hover:bg-[var(--bg-hover)] transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Data to Clipboard
              </button>
            </div>
          </div>
        )}
      </main>
      
      {(showAddForm || editingItem) && (
        <ProductForm
          item={editingItem}
          onSubmit={editingItem ? updateItem : addItem}
          onClose={() => { setShowAddForm(false); setEditingItem(null) }}
        />
      )}
      
      {showSubscriberForm && (
        <SubscriberForm
          onSubmit={addSubscriber}
          onClose={() => setShowSubscriberForm(false)}
        />
      )}
      
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}