# SmartFill AI — Protótipo Frenet

Protótipo navegável da feature **SmartFill AI** para a plataforma Frenet — um preenchedor preditivo de dimensões para e-commerce que usa histórico de envios para sugerir automaticamente peso e dimensões de pacotes.

## Sobre o protótipo

4 telas navegáveis que demonstram o fluxo completo:

| Tela | Rota | Descrição |
|------|------|-----------|
| 1 | `/pedidos` | Lista de pedidos importados do ERP |
| 2 | `/pedidos/78234` | Detalhe com SmartFill AI ativo (animações) |
| 3 | `/pedidos/78234/cotacao` | Cotação de frete gerada após aceitar |
| 4 | `/pedidos/historico` | Histórico mostrando aprendizado da IA |

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) — redireciona para `/pedidos`.

## Deploy na Vercel

```bash
npx vercel deploy
```

Ou conecte o repositório em [vercel.com/new](https://vercel.com/new).

## Stack

- **Next.js 14** — App Router
- **TypeScript**
- **Tailwind CSS** — com design system Frenético 2.0
- **Lucide React** — ícones
- **Vercel** — deploy

## Design System

Cores configuradas em `tailwind.config.ts`:

```ts
'frenet-dark': '#0C005A'       // sidebar
'frenet-violet': '#7B3FF3'     // primary
'frenet-violet-lightest': '#F2ECFE'  // AI highlight bg
'frenet-green': '#31C48D'      // success
'frenet-blue': '#3F83F8'       // info
```

Todos os dados são mockados em `lib/mockData.ts` — sem APIs reais.
