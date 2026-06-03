'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import {
  Home,
  Tag,
  Truck,
  Package,
  Sliders,
  DollarSign,
  HelpCircle,
  FileText,
  MapPin,
  AlertCircle,
  ChevronDown,
  type LucideIcon,
} from 'lucide-react'

type NavChild = {
  label: string
  href: string
  icon: LucideIcon
}

type NavItem = {
  icon: LucideIcon
  label: string
  href: string
  children?: NavChild[]
}

const navItems: NavItem[] = [
  { icon: Home, label: 'Home', href: '#' },
  { icon: Tag, label: 'Gerar Etiqueta', href: '/pedidos' },
  {
    icon: Truck,
    label: 'Meus Fretes',
    href: '/pedidos/historico',
    children: [
      { label: 'Etiquetas', href: '/pedidos/historico', icon: FileText },
      { label: 'Rastreio', href: '#', icon: MapPin },
      { label: 'Divergências', href: '#', icon: AlertCircle },
    ],
  },
  { icon: Package, label: 'Meios de Envio', href: '#' },
  { icon: Sliders, label: 'Regras de Frete', href: '#' },
  { icon: DollarSign, label: 'Financeiro', href: '#' },
  { icon: HelpCircle, label: 'Suporte', href: '#' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const isOnHistorico = pathname.includes('/historico')
  const [meusFretesOpen, setMeusFretesOpen] = useState(isOnHistorico)

  const isGeradorActive =
    pathname === '/pedidos' ||
    (pathname.startsWith('/pedidos/') && !pathname.includes('/historico'))

  return (
    <aside className="w-56 flex-shrink-0 bg-frenet-dark flex flex-col h-full">
      <div className="px-5 py-6 pb-8">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-frenet-violet rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L14 5V11L8 15L2 11V5L8 1Z" fill="white" />
            </svg>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Frenet</span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon

          if (item.children) {
            const childActive = isOnHistorico
            return (
              <div key={item.label}>
                <button
                  onClick={() => setMeusFretesOpen((o) => !o)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    childActive
                      ? 'text-white bg-white/10'
                      : 'text-white/65 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon size={17} />
                  <span className="flex-1 text-left">{item.label}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${meusFretesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {meusFretesOpen && (
                  <div className="ml-9 mt-0.5 space-y-0.5 animate-slide-down">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon
                      const childIsActive = pathname === child.href
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                            childIsActive
                              ? 'text-white bg-frenet-violet'
                              : 'text-white/55 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          <ChildIcon size={13} />
                          {child.label}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          }

          const active =
            item.href === '/pedidos' ? isGeradorActive : pathname === item.href

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? 'text-white bg-frenet-violet'
                  : 'text-white/65 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-4 border-t border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-frenet-violet rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">JL</span>
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-semibold truncate">João Loja</p>
            <p className="text-white/45 text-xs">Plano Pro</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
