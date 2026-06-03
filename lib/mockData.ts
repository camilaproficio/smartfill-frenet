export type AIStatus = 'ready' | 'learning' | 'complete'

export interface Order {
  id: string
  product: string
  channel: string
  recipientName: string
  recipientCity: string
  recipientState: string
  cep?: string
  email?: string
  weight: string | null
  dimensions: string | null
  aiStatus: AIStatus
}

export const orders: Order[] = [
  {
    id: '78234',
    product: 'Kit Skincare 3 peças',
    channel: 'Shopify',
    recipientName: 'Mariana Costa',
    recipientCity: 'São Paulo',
    recipientState: 'SP',
    cep: '04538-090',
    email: 'mariana@email.com',
    weight: null,
    dimensions: null,
    aiStatus: 'ready',
  },
  {
    id: '78235',
    product: 'Tênis Running Masculino',
    channel: 'Mercado Livre',
    recipientName: 'Carlos Souza',
    recipientCity: 'Curitiba',
    recipientState: 'PR',
    weight: null,
    dimensions: null,
    aiStatus: 'ready',
  },
  {
    id: '78236',
    product: 'Livro Coleção Harry Potter',
    channel: 'Shopify',
    recipientName: 'Ana Lima',
    recipientCity: 'Rio de Janeiro',
    recipientState: 'RJ',
    weight: null,
    dimensions: null,
    aiStatus: 'ready',
  },
  {
    id: '78237',
    product: 'Fone Bluetooth TWS',
    channel: 'Nuvemshop',
    recipientName: 'Pedro Matos',
    recipientCity: 'Belo Horizonte',
    recipientState: 'MG',
    weight: null,
    dimensions: null,
    aiStatus: 'learning',
  },
  {
    id: '78238',
    product: 'Vela Aromática 200g',
    channel: 'Shopify',
    recipientName: 'Fernanda Rocha',
    recipientCity: 'Porto Alegre',
    recipientState: 'RS',
    weight: null,
    dimensions: null,
    aiStatus: 'ready',
  },
  {
    id: '78239',
    product: 'Mochila Escolar 30L',
    channel: 'Magalu',
    recipientName: 'Roberto Silva',
    recipientCity: 'Salvador',
    recipientState: 'BA',
    weight: '1,2kg',
    dimensions: '40×30×20cm',
    aiStatus: 'complete',
  },
  {
    id: '78240',
    product: 'Câmera Instantânea',
    channel: 'Mercado Livre',
    recipientName: 'Juliana Ferreira',
    recipientCity: 'Fortaleza',
    recipientState: 'CE',
    weight: '0,8kg',
    dimensions: '25×20×15cm',
    aiStatus: 'complete',
  },
  {
    id: '78241',
    product: 'Perfume 100ml',
    channel: 'Shopify',
    recipientName: 'Marcos Alves',
    recipientCity: 'Recife',
    recipientState: 'PE',
    weight: '0,3kg',
    dimensions: '15×8×8cm',
    aiStatus: 'complete',
  },
]

export interface SmartFillSuggestion {
  weight: string
  length: string
  width: string
  height: string
  basedOn: number
  category: string
  accuracy: number
  previousShipments: {
    product: string
    channel: string
    weight: string
    dimensions: string
  }[]
}

export const smartFillSuggestions: Record<string, SmartFillSuggestion> = {
  '78234': {
    weight: '0,45',
    length: '22',
    width: '18',
    height: '12',
    basedOn: 23,
    category: 'Kits de cosméticos',
    accuracy: 91,
    previousShipments: [
      { product: 'Kit Hidratante 3 peças', channel: 'Shopify', weight: '0,43kg', dimensions: '22×18×12cm' },
      { product: 'Kit Cuidados Faciais', channel: 'Mercado Livre', weight: '0,46kg', dimensions: '21×17×11cm' },
      { product: 'Set Skincare Premium', channel: 'Nuvemshop', weight: '0,44kg', dimensions: '23×19×13cm' },
      { product: 'Kit Beleza Dia a Dia', channel: 'Shopify', weight: '0,41kg', dimensions: '20×16×10cm' },
    ],
  },
}

export interface FreightOption {
  id: string
  carrier: string
  price: number
  days: number
  onTimeRate: number
  badge?: string
  badgeColor?: 'blue' | 'violet' | 'gray'
  recommended?: boolean
  featured?: boolean
}

export const freightOptions: FreightOption[] = [
  {
    id: 'jadlog',
    carrier: 'Jadlog .com',
    price: 18.5,
    days: 2,
    onTimeRate: 94,
    badge: 'Mais rápida',
    badgeColor: 'blue',
    featured: true,
  },
  {
    id: 'loggi',
    carrier: 'Loggi',
    price: 15.0,
    days: 3,
    onTimeRate: 91,
    badge: 'Melhor custo-benefício',
    badgeColor: 'violet',
    recommended: true,
    featured: true,
  },
  {
    id: 'correios-pac',
    carrier: 'Correios PAC',
    price: 10.2,
    days: 7,
    onTimeRate: 78,
    badge: 'Mais econômica',
    badgeColor: 'gray',
    featured: true,
  },
  { id: 'total-express', carrier: 'Total Express', price: 12.8, days: 5, onTimeRate: 82 },
  { id: 'azul-cargo', carrier: 'Azul Cargo', price: 16.2, days: 3, onTimeRate: 88 },
  { id: 'mercado-envios', carrier: 'Mercado Envios', price: 13.5, days: 4, onTimeRate: 86 },
  { id: 'sequoia', carrier: 'Sequoia', price: 9.9, days: 8, onTimeRate: 75 },
]

export type HistorySource = 'ia-accepted' | 'ia-edited' | 'manual'

export interface HistoryEntry {
  id: string
  product: string
  dimensions: string
  source: HistorySource
  divergence: string | null
  date: string
}

export const historyEntries: HistoryEntry[] = [
  { id: '78210', product: 'Kit Hidratante 3 peças', dimensions: '0,43kg • 22×18×12cm', source: 'ia-accepted', divergence: null, date: '29/05/2026' },
  { id: '78215', product: 'Tênis Running Feminino', dimensions: '0,82kg • 33×23×14cm', source: 'ia-accepted', divergence: null, date: '30/05/2026' },
  { id: '78220', product: 'Livro Arte & Design', dimensions: '0,38kg • 25×18×2cm', source: 'ia-edited', divergence: 'R$ 2,30 extra', date: '31/05/2026' },
  { id: '78225', product: 'Fone Gamer USB', dimensions: '0,45kg • 28×20×12cm', source: 'ia-accepted', divergence: null, date: '01/06/2026' },
  { id: '78228', product: 'Vela Aromática 300g', dimensions: '0,55kg • 18×12×12cm', source: 'ia-accepted', divergence: null, date: '02/06/2026' },
  { id: '78232', product: 'Agenda Planner 2026', dimensions: '0,32kg • 22×15×2cm', source: 'manual', divergence: null, date: '03/06/2026' },
]
