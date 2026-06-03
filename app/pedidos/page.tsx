'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import MainLayout from '@/components/MainLayout'
import { orders } from '@/lib/mockData'
import { CheckCircle2, Sparkles, RefreshCw } from 'lucide-react'

type Filter = 'all' | 'missing' | 'complete'

function AIStatusBadge({ status }: { status: string }) {
  if (status === 'ready') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-frenet-violet-lightest text-frenet-violet border border-frenet-violet-light">
        ✦ IA pronta
      </span>
    )
  }
  if (status === 'learning') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-500">
        IA aprendendo
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-frenet-green border border-green-200">
      <CheckCircle2 size={11} />
      Completo
    </span>
  )
}

function ChannelBadge({ channel }: { channel: string }) {
  const colors: Record<string, string> = {
    Shopify: 'bg-green-50 text-green-700',
    'Mercado Livre': 'bg-yellow-50 text-yellow-700',
    Nuvemshop: 'bg-blue-50 text-blue-700',
    Magalu: 'bg-purple-50 text-purple-700',
  }
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded ${colors[channel] ?? 'bg-gray-100 text-gray-600'}`}>
      {channel}
    </span>
  )
}

export default function PedidosPage() {
  const router = useRouter()
  const [activeFilter, setActiveFilter] = useState<Filter>('missing')

  const filteredOrders = orders.filter((o) => {
    if (activeFilter === 'missing') return o.aiStatus !== 'complete'
    if (activeFilter === 'complete') return o.aiStatus === 'complete'
    return true
  })

  const missingCount = orders.filter((o) => o.aiStatus !== 'complete').length
  const completeCount = orders.filter((o) => o.aiStatus === 'complete').length

  return (
    <MainLayout>
      <div className="p-8">
        {/* Topbar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-frenet-text">Importar Pedidos</h1>
            <p className="text-sm text-frenet-text-secondary mt-0.5">Pedidos sincronizados do seu ERP</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-1.5 h-1.5 rounded-full bg-frenet-green" />
            <span className="text-xs font-medium text-green-700">Bling • Última sincronização há 3 min</span>
            <RefreshCw size={12} className="text-green-600" />
          </div>
        </div>

        {/* SmartFill AI Banner */}
        <div className="flex items-center justify-between p-4 mb-6 bg-frenet-violet-lightest border border-frenet-violet-light rounded-lg">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-frenet-violet rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles size={16} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-frenet-text">
                ✦ SmartFill AI identificou {missingCount} pedidos sem dimensões.
              </p>
              <p className="text-sm text-frenet-text-secondary mt-0.5">
                Preencha automaticamente com base no seu histórico de envios.
              </p>
            </div>
          </div>
          <button className="flex-shrink-0 ml-4 px-4 py-2 border border-frenet-violet text-frenet-violet text-sm font-semibold rounded-lg hover:bg-frenet-violet hover:text-white transition-all whitespace-nowrap">
            Preencher todos de uma vez
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-4">
          {[
            { key: 'all' as Filter, label: `Todos (${orders.length})` },
            { key: 'missing' as Filter, label: `✦ Sem dimensões (${missingCount})` },
            { key: 'complete' as Filter, label: `Completos (${completeCount})` },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === f.key
                  ? 'bg-frenet-violet text-white'
                  : 'bg-white text-frenet-text-secondary border border-frenet-border hover:border-frenet-violet hover:text-frenet-violet'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-frenet-border shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-frenet-border bg-frenet-bg/60">
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Pedido</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Produto</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Canal</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Destinatário</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Peso</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Dimensões</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Status IA</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Ação</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, idx) => (
                <tr
                  key={order.id}
                  className={`border-b border-frenet-border last:border-0 hover:bg-frenet-bg/40 transition-colors ${
                    idx % 2 === 0 ? '' : 'bg-frenet-bg/20'
                  }`}
                >
                  <td className="px-4 py-3.5">
                    <span className="text-sm font-semibold text-frenet-text">#{order.id}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-sm text-frenet-text max-w-[180px] block truncate">{order.product}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <ChannelBadge channel={order.channel} />
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-sm text-frenet-text-secondary">
                      {order.recipientCity}-{order.recipientState}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    {order.weight ? (
                      <span className="text-sm text-frenet-text">{order.weight}</span>
                    ) : (
                      <span className="text-sm text-frenet-text-secondary/50">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {order.dimensions ? (
                      <span className="text-sm text-frenet-text">{order.dimensions}</span>
                    ) : (
                      <span className="text-sm text-frenet-text-secondary/50">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <AIStatusBadge status={order.aiStatus} />
                  </td>
                  <td className="px-4 py-3.5">
                    {order.aiStatus !== 'complete' ? (
                      <button
                        onClick={() => router.push(`/pedidos/${order.id}`)}
                        className="px-3.5 py-1.5 bg-frenet-violet text-white text-xs font-semibold rounded-lg hover:bg-violet-700 transition-colors"
                      >
                        Preencher
                      </button>
                    ) : (
                      <button className="px-3.5 py-1.5 border border-frenet-green text-frenet-green text-xs font-semibold rounded-lg hover:bg-green-50 transition-colors">
                        Gerar etiqueta
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-frenet-text-secondary mt-3 text-right">
          Mostrando {filteredOrders.length} de {orders.length} pedidos
        </p>
      </div>
    </MainLayout>
  )
}
