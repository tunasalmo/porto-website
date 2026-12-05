export type Shot = {
  src: string
  alt: string
  width: number
  height: number
}

export type Project = {
  slug: string
  index: string
  title: string
  tagline: string
  year: string
  role: string
  summary: string
  problem: string
  solution: string
  evidence: string[]
  tech: string[]
  shots: Shot[]
  repo: string
  demo?: string
  note?: string
}

export const projects: Project[] = [
  {
    slug: 'barengan',
    index: '01',
    title: 'Barengan',
    tagline: 'Shared finance app',
    year: '2026',
    role: 'Solo build',
    summary:
      'A shared finance app for group savings: real-time balances, an append-only ledger, and a settlement plan members can check against each other.',
    problem:
      'Group savings and shared costs usually live in a chat thread. When someone asks who still owes what, the answer is a screenshot and a guess, and a mistyped entry can never be cleanly corrected.',
    solution:
      'Barengan keeps one ledger per group. Entries are append-only, so a correction is a reversal that leaves the original visible. Balances are computed from the ledger, members cross-verify each other’s entries, and the app suggests the shortest set of transfers to settle up.',
    evidence: [
      '30 Vitest unit tests plus pgTAP database tests, run against the same financial rules members see.',
      'Financial rules enforced inside PostgreSQL: Row Level Security on every table and atomic functions that take an idempotency key, so a double submit cannot post twice.',
      'Realtime balances through Supabase Realtime; the ledger stays the single source of truth.',
      'Settlement recommendation that reduces the number of transfers a group has to make.',
    ],
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Zod', 'Vitest'],
    shots: [
      {
        src: '/images/barengan-1.webp',
        alt: 'Barengan group screen listing the groups a member belongs to, with an admin role label and an open-group action.',
        width: 1600,
        height: 818,
      },
      {
        src: '/images/barengan-2.webp',
        alt: 'Barengan dashboard summarising active and completed saving plans with their target budgets.',
        width: 1600,
        height: 815,
      },
    ],
    repo: 'https://github.com/tunasalmo/barengan',
    demo: 'https://barengan-lake.vercel.app',
  },
  {
    slug: 'ide-segar',
    index: '02',
    title: 'IDE Segar',
    tagline: 'Sales prediction dashboard',
    year: '2026',
    role: 'Solo build',
    summary:
      'A dashboard that forecasts 90-day demand per product for a printing business, so stock decisions come from invoices instead of instinct.',
    problem:
      'The owner could not tell which products needed restocking first. Sales history existed in invoices, but nothing turned it into a per-product forecast or a priority order for purchasing.',
    solution:
      'Weekly sales are aggregated per product, a linear regression projects the next 90 days, and each product receives a stock-priority label. The dashboard reports model error on a four-week hold-out window, so the forecast can be judged rather than trusted blindly.',
    evidence: [
      '214 sales invoices imported by CSV, cleaned, and aggregated per product per week.',
      'Forecast evaluated on a 4-week hold-out set with MAE, RMSE, and MAPE shown next to the prediction.',
      'A scheduled job regenerates predictions weekly; the last run is timestamped on the dashboard.',
      'Admin screens for products, customers, categories, and CSV reports.',
    ],
    tech: ['Laravel 12', 'Vue 3', 'Inertia.js', 'MySQL', 'Chart.js'],
    shots: [
      {
        src: '/images/ide-segar-1.webp',
        alt: 'IDE Segar Printing admin dashboard with revenue, order, customer, and unpaid invoice cards.',
        width: 1600,
        height: 827,
      },
      {
        src: '/images/ide-segar-2.webp',
        alt: 'IDE Segar sales prediction screen showing forecast revenue, estimated orders, and model accuracy with MAPE on a four-week hold-out.',
        width: 1600,
        height: 824,
      },
    ],
    repo: 'https://github.com/tunasalmo/ide-segar-prediction-sale',
    note: 'Screenshots use the business dashboard; customer records are not shown.',
  },
  {
    slug: 'preorderku',
    index: '03',
    title: 'PreOrderKu',
    tagline: 'Pre-order platform',
    year: '2026',
    role: 'Solo build',
    summary:
      'A pre-order platform for campus food sellers: one public link, no buyer account, stock and deadline checked on the server, payment through Midtrans.',
    problem:
      'Campus food sellers take next-day orders through chat. Stock is counted by hand, deadlines slip, and unpaid or duplicate orders turn into wasted ingredients.',
    solution:
      'Each seller shares one public link and buyers order without signing up. The server checks the deadline and decrements stock inside a single atomic function, so two buyers cannot claim the last portion. Midtrans handles payment, and the webhook signature is verified before an order is marked paid.',
    evidence: [
      'Atomic place_order function locks and decrements stock; duplicate submissions are rejected by the database, not by the interface.',
      'Row Level Security isolates each seller’s products, orders, and reports.',
      'Midtrans webhook signature verified before any payment status changes.',
      'Production recommendation based on the average of the last three purchase orders plus 10 percent.',
    ],
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Midtrans', 'Vercel'],
    shots: [
      {
        src: '/images/preorderku-1.webp',
        alt: 'PreOrderKu public order page for a campus food seller, with pickup schedule, order deadline, countdown, and menu quantities.',
        width: 1600,
        height: 819,
      },
      {
        src: '/images/preorderku-2.webp',
        alt: 'PreOrderKu seller dashboard listing pre-orders with product, schedule, deadline, and order counts.',
        width: 1600,
        height: 807,
      },
      {
        src: '/images/preorderku-3.webp',
        alt: 'PreOrderKu order summary with item quantities, total, pickup time, and a claim code.',
        width: 1600,
        height: 819,
      },
    ],
    repo: 'https://github.com/tunasalmo/preorderku',
    demo: 'https://preorderku.vercel.app',
  },
  {
    slug: 'pdc-production',
    index: '04',
    title: 'PDC Production',
    tagline: 'Product catalog with recommendations',
    year: '2026',
    role: 'Thesis project',
    summary:
      'A furniture catalog that recommends similar products using Indonesian text preprocessing, TF-IDF, and cosine similarity, built as my undergraduate thesis.',
    problem:
      'Visitors browsing a furniture catalog had no path from one product to another that looked or functioned similarly, so a session usually ended on the first product page.',
    solution:
      'Product descriptions are stemmed with Sastrawi, weighted with TF-IDF, and compared with cosine similarity. The catalog surfaces the five closest products with a visible similarity score, and an admin dashboard lets the owner manage products, categories, and stopwords without touching code.',
    evidence: [
      'Indonesian preprocessing pipeline: case folding, tokenizing, stopword removal, and Sastrawi stemming.',
      'TF-IDF vectors and cosine similarity computed across the product corpus; each recommendation carries its score.',
      'Admin dashboard for products, categories, and stopwords, so the corpus can be corrected without a deploy.',
      'Submitted as the undergraduate thesis for the Informatics Engineering degree.',
    ],
    tech: ['Laravel 12', 'React', 'Tailwind CSS', 'Sastrawi', 'MySQL'],
    shots: [
      {
        src: '/images/pdc-1.webp',
        alt: 'PDC Production catalog landing page with search and category filters for interior products.',
        width: 1600,
        height: 763,
      },
      {
        src: '/images/pdc-2.webp',
        alt: 'PDC Production product detail page for a multifunction sofa bed with price, material, and availability.',
        width: 1600,
        height: 823,
      },
      {
        src: '/images/pdc-3.webp',
        alt: 'PDC admin recommendation dataset screen showing cleaned product text and the highest cosine similarity pairs.',
        width: 1600,
        height: 818,
      },
    ],
    repo: 'https://github.com/tunasalmo/pdc-production',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
export const getNeighbours = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: null, next: null }
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}
