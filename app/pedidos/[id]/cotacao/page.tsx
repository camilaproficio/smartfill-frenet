'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import MainLayout from '@/components/MainLayout'
import { freightOptions } from '@/lib/mockData'
import { ArrowLeft, CheckCircle2, Sparkles, Clock, Star, ChevronDown, ChevronUp, Zap } from 'lucide-react'

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

const badgeStyles = {
  blue: 'bg-frenet-blue/10 text-frenet-blue border-frenet-blue/20',
  violet: 'bg-frenet-violet-lightest text-frenet-violet border-frenet-violet-light',
  gray: 'bg-gray-100 text-gray-600 border-gray-200',
}

export default function CotacaoPage() {
  const params = useParams()
  const id = params.id as string
  const [showAll, setShowAll] = useState(false)
  const [selectedCarrier, setSelectedCarrier] = useState<string | null>(null)

  const featured = freightOptions.filter((f) => f.featured)
  const extra = freightOptions.filter((f) => !f.featured)

  return (
    <MainLayout>
      <div className="p-8 max-w-3xl">
        {/* Topbar */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            href={`/pedidos/${id}`}
            className="flex items-center gap-1.5 text-sm text-frenet-text-secondary hover:text-frenet-violet transition-colors"
          >
            <ArrowLeft size={16} />
            Detalhes do pedido
          </Link>
          <span className="text-frenet-border">/</span>
          <span className="text-sm font-semibold text-frenet-text">Cotação de frete</span>
        </div>

        {/* Confirmation Banner */}
        <div className="flex items-center gap-3 p-4 mb-6 bg-green-50 border border-green-200 rounded-lg animate-fade-in">
          <div className="w-8 h-8 bg-frenet-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={16} className="text-frenet-green" />
          </div>
          <div>
            <p className="text-sm font-semibold text-green-800">
              ✓ Dimensões preenchidas pela IA em 3 segundos.
            </p>
            <p className="text-xs text-green-700 mt-0.5">Antes levava ~5 minutos manualmente.</p>
          </div>
          <div className="ml-auto flex-shrink-0 px-3 py-1.5 bg-green-100 rounded-lg">
            <div className="flex items-center gap-1.5 text-xs font-bold text-green-800">
              <Zap size={12} />
              5min → 3seg
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-frenet-text">Escolha o frete para o pedido #{id}</h1>
          <p className="text-sm text-frenet-text-secondary mt-1">
            São Paulo-SP • 0,45 kg • 22×18×12 cm
          </p>
        </div>

        {/* Featured Cards */}
        <div className="space-y-3 mb-4">
          {featured.map((option) => {
            const isSelected = selectedCarrier === option.id
            const isRecommended = option.recommended
            return (
              <div
                key={option.id}
                className={`bg-white rounded-lg border transition-all duration-200 cursor-pointer shadow-card ${
                  isSelected
                    ? 'border-frenet-violet shadow-card-hover ring-1 ring-frenet-violet/30'
                    : isRecommended
                    ? 'border-frenet-violet-light hover:border-frenet-violet hover:shadow-card-hover'
                    : 'border-frenet-border hover:border-frenet-violet/30 hover:shadow-card-hover'
                }`}
                onClick={() => setSelectedCarrier(option.id)}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {/* Radio */}
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0 transition-all ${
                          isSelected
                            ? 'border-frenet-violet bg-frenet-violet'
                            : 'border-frenet-border'
                        }`}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base font-bold text-frenet-text">{option.carrier}</span>
                          {option.badge && option.badgeColor && (
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${badgeStyles[option.badgeColor]}`}
                            >
                              {option.badge}
                            </span>
                          )}
                          {isRecommended && (
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-frenet-violet-lightest text-frenet-violet border border-frenet-violet-light flex items-center gap-1">
                              <Sparkles size={10} />
                              IA recomenda para esse CEP
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm text-frenet-text-secondary">
                          <span className="flex items-center gap-1">
                            <Clock size={13} />
                            {option.days} {option.days === 1 ? 'dia útil' : 'dias úteis'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star size={13} className="text-frenet-orange fill-frenet-orange" />
                            {option.onTimeRate}% no prazo p/ SP
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="text-2xl font-bold text-frenet-text">{formatPrice(option.price)}</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedCarrier(option.id)
                        }}
                        className={`mt-2 px-5 py-2 text-sm font-semibold rounded-lg transition-all ${
                          isSelected
                            ? 'bg-frenet-violet text-white'
                            : 'bg-frenet-violet-lightest text-frenet-violet border border-frenet-violet-light hover:bg-frenet-violet hover:text-white'
                        }`}
                      >
                        {isSelected ? '✓ Selecionado' : 'Selecionar'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Show More */}
        <button
          onClick={() => setShowAll((s) => !s)}
          className="flex items-center gap-1.5 text-sm font-medium text-frenet-violet hover:underline mb-3"
        >
          {showAll ? (
            <>
              <ChevronUp size={14} />
              Ocultar opções
            </>
          ) : (
            <>
              <ChevronDown size={14} />
              Ver todas as opções ({extra.length} transportadoras)
            </>
          )}
        </button>

        {/* Extra Options */}
        {showAll && (
          <div className="bg-white rounded-lg border border-frenet-border shadow-card overflow-hidden animate-fade-in">
            {extra.map((option, idx) => (
              <div
                key={option.id}
                className={`flex items-center justify-between px-5 py-3.5 cursor-pointer hover:bg-frenet-bg/50 transition-colors ${
                  idx < extra.length - 1 ? 'border-b border-frenet-border' : ''
                } ${selectedCarrier === option.id ? 'bg-frenet-violet-lightest' : ''}`}
                onClick={() => setSelectedCarrier(option.id)}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      selectedCarrier === option.id
                        ? 'border-frenet-violet bg-frenet-violet'
                        : 'border-frenet-border'
                    }`}
                  >
                    {selectedCarrier === option.id && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-frenet-text">{option.carrier}</p>
                    <p className="text-xs text-frenet-text-secondary mt-0.5">
                      {option.days} dias úteis • ★ {option.onTimeRate}% no prazo p/ SP
                    </p>
                  </div>
                </div>
                <span className="text-base font-bold text-frenet-text">{formatPrice(option.price)}</span>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        {selectedCarrier && (
          <div className="mt-6 flex items-center justify-between p-4 bg-frenet-violet-lightest border border-frenet-violet-light rounded-lg animate-fade-in">
            <div>
              <p className="text-sm font-semibold text-frenet-text">
                {freightOptions.find((f) => f.id === selectedCarrier)?.carrier} selecionada
              </p>
              <p className="text-xs text-frenet-text-secondary mt-0.5">
                {formatPrice(freightOptions.find((f) => f.id === selectedCarrier)?.price ?? 0)}
              </p>
            </div>
            <button className="px-6 py-2.5 bg-frenet-violet text-white text-sm font-semibold rounded-lg hover:bg-violet-700 transition-colors">
              Gerar etiqueta
            </button>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
