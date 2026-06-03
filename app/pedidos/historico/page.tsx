'use client'

import { useEffect, useState } from 'react'
import MainLayout from '@/components/MainLayout'
import { historyEntries, type HistorySource } from '@/lib/mockData'
import { Sparkles, CheckCircle2, AlertTriangle, TrendingUp, Clock, ShieldCheck } from 'lucide-react'

function SourceBadge({ source }: { source: HistorySource }) {
  if (source === 'ia-accepted') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-frenet-violet-lightest text-frenet-violet border border-frenet-violet-light">
        ✦ IA (aceito)
      </span>
    )
  }
  if (source === 'ia-edited') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-orange-50 text-frenet-orange border border-orange-200">
        ✦ IA (editado)
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200">
      Manual
    </span>
  )
}

function DivergenceBadge({ divergence }: { divergence: string | null }) {
  if (!divergence) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-frenet-green">
        <CheckCircle2 size={12} />
        Sem divergência
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-frenet-orange">
      <AlertTriangle size={12} />
      {divergence}
    </span>
  )
}

export default function HistoricoPage() {
  const [progressWidth, setProgressWidth] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setProgressWidth(93), 300)
    return () => clearTimeout(t)
  }, [])

  const stats = [
    { icon: Sparkles, label: 'Etiquetas com IA', value: '34', color: 'text-frenet-violet' },
    { icon: Clock, label: 'Tempo economizado', value: '~2h 50min', color: 'text-frenet-blue' },
    { icon: ShieldCheck, label: 'Divergências evitadas', value: '3 (R$ 47,60)', color: 'text-frenet-green' },
    { icon: TrendingUp, label: 'Precisão atual', value: '93%', color: 'text-frenet-violet' },
  ]

  return (
    <MainLayout>
      <div className="p-8">
        {/* Topbar */}
        <div className="mb-6">
          <p className="text-xs text-frenet-text-secondary mb-1">Meus Fretes / Etiquetas</p>
          <h1 className="text-xl font-bold text-frenet-text">Histórico de Etiquetas</h1>
        </div>

        {/* Learning Banner */}
        <div className="flex items-center gap-3 p-4 mb-6 bg-frenet-violet-lightest border border-frenet-violet-light rounded-lg">
          <div className="w-8 h-8 bg-frenet-violet rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-frenet-violet">
              ✦ SmartFill AI aprendeu com 47 novos envios este mês.
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-frenet-text-secondary">Precisão atual:</span>
              <span className="text-xs font-bold text-frenet-text line-through text-frenet-text-secondary/60">91%</span>
              <span className="text-xs text-frenet-text-secondary">→</span>
              <span className="text-xs font-bold text-frenet-green">93%</span>
              <span className="text-xs px-1.5 py-0.5 bg-green-100 text-frenet-green rounded font-semibold">↑ +2%</span>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Table */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-lg border border-frenet-border shadow-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-frenet-border bg-frenet-bg/60">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Pedido</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Produto</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Dimensões usadas</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Fonte</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Divergência</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-frenet-text-secondary uppercase tracking-wide">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {historyEntries.map((entry, idx) => (
                    <tr
                      key={entry.id}
                      className={`border-b border-frenet-border last:border-0 hover:bg-frenet-bg/30 transition-colors ${
                        idx % 2 === 0 ? '' : 'bg-frenet-bg/20'
                      }`}
                    >
                      <td className="px-4 py-3.5">
                        <span className="text-sm font-semibold text-frenet-text">#{entry.id}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-sm text-frenet-text max-w-[160px] block truncate">{entry.product}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs text-frenet-text-secondary font-mono">{entry.dimensions}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <SourceBadge source={entry.source} />
                      </td>
                      <td className="px-4 py-3.5">
                        <DivergenceBadge divergence={entry.divergence} />
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs text-frenet-text-secondary">{entry.date}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side Card */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg border border-frenet-border shadow-card p-5 sticky top-8">
              <h3 className="text-sm font-bold text-frenet-text mb-1 flex items-center gap-2">
                <Sparkles size={14} className="text-frenet-violet" />
                Impacto do SmartFill
              </h3>
              <p className="text-xs text-frenet-text-secondary mb-4">este mês</p>

              <div className="space-y-4">
                {stats.map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-frenet-bg rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className={color} />
                    </div>
                    <div>
                      <p className="text-xs text-frenet-text-secondary">{label}</p>
                      <p className={`text-sm font-bold mt-0.5 ${color}`}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-frenet-border">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-frenet-text-secondary">Precisão atual</span>
                  <span className="text-xs font-bold text-frenet-violet">{progressWidth}%</span>
                </div>
                <div className="h-2 bg-frenet-bg rounded-full overflow-hidden">
                  <div
                    className="h-full bg-frenet-violet rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progressWidth}%` }}
                  />
                </div>
                <p className="text-xs text-frenet-text-secondary mt-2 leading-relaxed">
                  O modelo aprende a cada envio. Quanto mais você usa, mais preciso fica.
                </p>
              </div>

              <div className="mt-4 p-3 bg-frenet-violet-lightest rounded-lg border border-frenet-violet-light">
                <p className="text-xs font-semibold text-frenet-violet mb-1">Dica SmartFill</p>
                <p className="text-xs text-frenet-text-secondary leading-relaxed">
                  Aceitar sugestões aumenta a base de aprendizado e melhora as próximas previsões.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
