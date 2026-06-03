'use client'

import { useEffect, useState, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import MainLayout from '@/components/MainLayout'
import { orders, smartFillSuggestions } from '@/lib/mockData'
import { ArrowLeft, Sparkles, ChevronDown, CheckCircle2, Info, TrendingUp } from 'lucide-react'

type SmartFillState = 'idle' | 'loading' | 'suggested' | 'accepted'

function DimensionField({
  label,
  unit,
  value,
  state,
}: {
  label: string
  unit: string
  value: string
  state: SmartFillState
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-frenet-text mb-1.5">
        {label} <span className="text-frenet-text-secondary font-normal">({unit})</span>
      </label>
      {state === 'loading' ? (
        <div className="animate-shimmer h-11 rounded-lg" />
      ) : (
        <div className="relative">
          {(state === 'suggested' || state === 'accepted') && (
            <span className="absolute left-3 top-3 text-frenet-violet text-sm pointer-events-none select-none leading-none">
              ✦
            </span>
          )}
          <input
            type="text"
            defaultValue={state === 'idle' ? '' : value}
            readOnly={state === 'accepted'}
            className={`w-full h-11 border rounded-lg text-sm font-medium transition-all duration-300 outline-none focus:ring-2 focus:ring-frenet-violet/20 ${
              state === 'idle'
                ? 'bg-white border-frenet-border pl-3 pr-3 text-frenet-text placeholder-frenet-text-secondary/50'
                : state === 'suggested'
                ? 'bg-frenet-violet-lightest border-frenet-violet-light pl-8 pr-32 text-frenet-text'
                : 'bg-white border-green-200 pl-8 pr-32 text-frenet-text'
            }`}
          />
          {state === 'suggested' && (
            <span className="absolute right-2 top-2 text-xs px-2 py-1 rounded-full font-medium bg-frenet-violet-light text-frenet-violet pointer-events-none">
              ✦ sugerido pela IA
            </span>
          )}
          {state === 'accepted' && (
            <span className="absolute right-2 top-2 text-xs px-2 py-1 rounded-full font-medium bg-green-100 text-frenet-green pointer-events-none flex items-center gap-1">
              <CheckCircle2 size={11} />
              confirmado
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const order = orders.find((o) => o.id === id)
  const suggestion = smartFillSuggestions[id]

  const [sfState, setSfState] = useState<SmartFillState>('idle')
  const [showTooltip, setShowTooltip] = useState(false)
  const tooltipRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t1 = setTimeout(() => setSfState('loading'), 500)
    const t2 = setTimeout(() => setSfState('suggested'), 2000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target as Node)) {
        setShowTooltip(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleAccept = () => {
    setSfState('accepted')
    setTimeout(() => router.push(`/pedidos/${id}/cotacao`), 1500)
  }

  const handleManual = () => {
    setSfState('idle')
  }

  if (!order) {
    return (
      <MainLayout>
        <div className="p-8">
          <p className="text-frenet-text-secondary">Pedido não encontrado.</p>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="p-8">
        {/* Topbar */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/pedidos"
            className="flex items-center gap-1.5 text-sm text-frenet-text-secondary hover:text-frenet-violet transition-colors"
          >
            <ArrowLeft size={16} />
            Gerar Etiqueta
          </Link>
          <span className="text-frenet-border">/</span>
          <span className="text-sm font-semibold text-frenet-text">Pedido #{order.id}</span>
        </div>

        <div className="grid grid-cols-[3fr_2fr] gap-6">
          {/* LEFT COLUMN */}
          <div className="space-y-5">
            {/* Order Info */}
            <div className="bg-white rounded-lg border border-frenet-border shadow-card p-5">
              <h2 className="text-sm font-semibold text-frenet-text-secondary uppercase tracking-wide mb-4">
                Dados do pedido
              </h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-frenet-text-secondary block mb-0.5">Número</span>
                  <span className="font-semibold text-frenet-text">#{order.id}</span>
                </div>
                <div>
                  <span className="text-frenet-text-secondary block mb-0.5">Canal</span>
                  <span className="font-semibold text-frenet-text">{order.channel}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-frenet-text-secondary block mb-0.5">Produto</span>
                  <span className="font-semibold text-frenet-text">{order.product}</span>
                </div>
                <div>
                  <span className="text-frenet-text-secondary block mb-0.5">Destinatário</span>
                  <span className="font-semibold text-frenet-text">{order.recipientName}</span>
                  {order.email && (
                    <span className="text-frenet-text-secondary block text-xs mt-0.5">{order.email}</span>
                  )}
                </div>
                <div>
                  <span className="text-frenet-text-secondary block mb-0.5">CEP destino</span>
                  <span className="font-semibold text-frenet-text">
                    {order.cep ?? '—'}{' '}
                    <span className="font-normal text-frenet-text-secondary">
                      ({order.recipientCity}-{order.recipientState})
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* SmartFill Dimensions */}
            <div className="bg-white rounded-lg border border-frenet-border shadow-card p-5">
              <h2 className="text-sm font-semibold text-frenet-text-secondary uppercase tracking-wide mb-4">
                Dimensões e peso
              </h2>

              {/* Loading text */}
              {sfState === 'loading' && (
                <p className="text-sm text-frenet-violet font-medium flex items-center gap-2 mb-4 animate-fade-in">
                  <Sparkles size={14} className="animate-pulse" />
                  Analisando seu histórico de envios...
                </p>
              )}

              {/* AI Banner */}
              {(sfState === 'suggested' || sfState === 'accepted') && suggestion && (
                <div
                  className={`relative mb-4 p-4 rounded-lg border-l-[3px] animate-fade-in transition-all ${
                    sfState === 'accepted'
                      ? 'bg-green-50 border-l-frenet-green'
                      : 'bg-frenet-violet-lightest border-l-frenet-violet'
                  }`}
                >
                  {sfState === 'suggested' ? (
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-frenet-violet flex items-center gap-1.5">
                          <Sparkles size={14} />
                          SmartFill AI — Sugestão baseada em {suggestion.basedOn} envios similares
                        </p>
                        <p className="text-xs text-frenet-text-secondary mt-1">
                          de &quot;{suggestion.category}&quot; na sua conta
                        </p>
                      </div>
                      <div className="relative flex-shrink-0" ref={tooltipRef}>
                        <button
                          onClick={() => setShowTooltip((s) => !s)}
                          className="flex items-center gap-1 text-xs font-medium text-frenet-violet hover:underline"
                        >
                          <Info size={12} />
                          Por que isso?
                          <ChevronDown
                            size={12}
                            className={`transition-transform ${showTooltip ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {showTooltip && (
                          <div className="absolute right-0 top-full mt-2 z-20 bg-white rounded-lg shadow-card-hover border border-frenet-border w-64 p-4 animate-fade-in">
                            <p className="text-xs font-semibold text-frenet-text mb-2">
                              Com base nos seus últimos {suggestion.basedOn} envios de kits de skincare e cosméticos:
                            </p>
                            <ul className="space-y-1.5 text-xs text-frenet-text-secondary">
                              <li>• Peso médio: 0,42–0,48 kg</li>
                              <li>• Dimensão mais comum: 20×16×10 a 24×20×14 cm</li>
                              <li>• Acurácia histórica: {suggestion.accuracy}% (sem divergências de cubagem)</li>
                            </ul>
                            <button
                              onClick={() => setShowTooltip(false)}
                              className="mt-3 text-xs text-frenet-violet font-semibold hover:underline"
                            >
                              Fechar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm font-semibold text-frenet-green flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      Sugestão aceita! Calculando melhores fretes...
                    </p>
                  )}
                </div>
              )}

              {/* Fields */}
              <div className="grid grid-cols-2 gap-4">
                <DimensionField
                  label="Peso"
                  unit="kg"
                  value={suggestion?.weight ?? ''}
                  state={sfState}
                />
                <DimensionField
                  label="Comprimento"
                  unit="cm"
                  value={suggestion?.length ?? ''}
                  state={sfState}
                />
                <DimensionField
                  label="Largura"
                  unit="cm"
                  value={suggestion?.width ?? ''}
                  state={sfState}
                />
                <DimensionField
                  label="Altura"
                  unit="cm"
                  value={suggestion?.height ?? ''}
                  state={sfState}
                />
              </div>

              {/* Action Buttons */}
              {sfState === 'suggested' && (
                <div className="flex gap-3 mt-5 animate-fade-in">
                  <button
                    onClick={handleAccept}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-frenet-violet text-white text-sm font-semibold rounded-lg hover:bg-violet-700 transition-colors"
                  >
                    <CheckCircle2 size={16} />
                    Aceitar sugestão
                  </button>
                  <button
                    onClick={handleManual}
                    className="px-5 py-2.5 border border-frenet-violet text-frenet-violet text-sm font-semibold rounded-lg hover:bg-frenet-violet-lightest transition-colors"
                  >
                    Editar manualmente
                  </button>
                </div>
              )}

              {sfState === 'accepted' && (
                <div className="mt-4 flex items-center gap-2 text-sm text-frenet-green animate-fade-in">
                  <div className="w-4 h-4 border-2 border-frenet-green border-t-transparent rounded-full animate-spin" />
                  Preparando cotação de frete...
                </div>
              )}

              {sfState === 'idle' && (
                <button className="mt-5 w-full py-2.5 bg-frenet-violet text-white text-sm font-semibold rounded-lg hover:bg-violet-700 transition-colors">
                  Calcular frete
                </button>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          {suggestion && (
            <div className="space-y-4">
              {/* Previous Shipments */}
              <div className="bg-white rounded-lg border border-frenet-border shadow-card p-5">
                <h3 className="text-sm font-semibold text-frenet-text mb-4 flex items-center gap-2">
                  <Sparkles size={14} className="text-frenet-violet" />
                  Envios anteriores similares
                </h3>
                <div className="space-y-3">
                  {suggestion.previousShipments.map((s, i) => (
                    <div
                      key={i}
                      className="p-3 bg-frenet-bg rounded-lg border border-frenet-border"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-frenet-text">{s.product}</p>
                          <p className="text-xs text-frenet-text-secondary mt-0.5">{s.channel}</p>
                        </div>
                        <span className="text-xs text-frenet-green font-medium flex items-center gap-1 flex-shrink-0">
                          <CheckCircle2 size={11} />
                          Sem divergência
                        </span>
                      </div>
                      <div className="flex gap-3 mt-2">
                        <span className="text-xs text-frenet-text-secondary font-medium">{s.weight}</span>
                        <span className="text-xs text-frenet-text-secondary">•</span>
                        <span className="text-xs text-frenet-text-secondary font-medium">{s.dimensions}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accuracy */}
              <div className="bg-white rounded-lg border border-frenet-border shadow-card p-5">
                <h3 className="text-sm font-semibold text-frenet-text mb-3 flex items-center gap-2">
                  <TrendingUp size={14} className="text-frenet-violet" />
                  Precisão do modelo para esta categoria
                </h3>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1 bg-frenet-bg rounded-full h-2 mr-3 overflow-hidden">
                    <div
                      className="h-full bg-frenet-violet rounded-full transition-all duration-1000"
                      style={{ width: `${suggestion.accuracy}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-frenet-violet flex-shrink-0">
                    {suggestion.accuracy}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-frenet-green">Alta confiança</span>
                </div>
                <p className="text-xs text-frenet-text-secondary mt-3 leading-relaxed">
                  Baseado em {suggestion.basedOn} envios. Quanto mais você usar, mais preciso fica.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
