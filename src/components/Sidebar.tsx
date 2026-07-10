import Link from 'next/link'
import { useState } from 'react'

interface NavItem {
  label: string
  href: string
  icon: string
  active?: boolean
}

interface SidebarProps {
  items: NavItem[]
  className?: string
}

export function Sidebar({ items, className = '' }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`bg-gray-900 text-white w-64 min-h-screen transition-all duration-300 ${className}`}>
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold">
            K
          </div>
          <h1 className="text-xl font-bold">KompetenzPraktikum</h1>
        </div>
      </div>

      <nav className="space-y-1 px-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              item.active
                ? 'bg-indigo-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
