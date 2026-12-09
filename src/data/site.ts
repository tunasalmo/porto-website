export const site = {
  name: 'Saddam Muhammad',
  role: 'Web developer',
  location: 'Pamulang, South Tangerang, Indonesia',
  email: 'muhamadsadam712@gmail.com',
  github: 'https://github.com/tunasalmo',
  githubLabel: 'github.com/tunasalmo',
  linkedin: 'https://www.linkedin.com/in/saddam-muhammad-940a6535a',
  linkedinLabel: 'linkedin.com/in/saddam-muhammad',
  cv: '/cv/CV_Saddam_Muhammad.pdf',
  headline: 'I build web apps that handle data, money, and orders.',
  support:
    'Informatics Engineering graduate from Universitas Pamulang. Four shipped projects with Laravel, Vue, Next.js, and PostgreSQL. Open to junior web, IT support, and data roles.',
  status: 'Open to work',
}

export const marqueeSkills = [
  'Laravel',
  'Next.js',
  'TypeScript',
  'PostgreSQL',
  'Supabase',
  'Vue 3',
  'MySQL',
  'Tailwind CSS',
  'Row Level Security',
  'Sastrawi',
  'TF-IDF',
  'IT Support',
]

export const about = [
  'I studied Informatics Engineering at Universitas Pamulang and finished with a 3.6 GPA. Most of what I know came from shipping four applications end to end: a shared finance ledger, a sales prediction dashboard, a pre-order platform with online payments, and my thesis catalog with TF-IDF recommendations.',
  'Before that, I spent five months as a picker and packer at PT Astro Technologies Indonesia, checking item type and quantity against the order document before dispatch. The job taught me to read a specification twice and to treat a mismatch as a stop sign, not a footnote.',
  'That habit carried into code. I put the financial rules in the database — row level security, atomic functions, idempotency keys — and test them with Vitest and pgTAP, because a wrong balance is worse than a slow page.',
]

export const metrics = [
  { value: 4, suffix: '', label: 'shipped projects' },
  { value: 30, suffix: '', label: 'unit tests on one app' },
  { value: 214, suffix: '', label: 'invoices in the forecast' },
  { value: 90, suffix: ' days', label: 'demand horizon' },
]

export const skillGroups = [
  {
    title: 'Web and Backend',
    items: ['PHP', 'Laravel', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue 3', 'Inertia.js', 'Tailwind CSS'],
  },
  {
    title: 'Data and Database',
    items: ['MySQL', 'PostgreSQL', 'Supabase', 'SQL', 'Row Level Security', 'pgTAP', 'Vitest', 'Excel'],
  },
  {
    title: 'Office and Documentation',
    items: ['Excel', 'Word', 'PowerPoint', 'CSV reporting', 'Technical documentation', 'Data entry'],
  },
  {
    title: 'Networking',
    items: ['Computer networking', 'Cisco networking basics', 'Hardware checks', 'IT support'],
  },
]

export type TimelineItem = {
  period: string
  title: string
  org: string
  detail: string
  kind: 'work' | 'education' | 'certificate'
  credential?: {
    issueDate: string
    expirationDate: string
    id: string
    skills: string[]
  }
}

export const timeline: TimelineItem[] = [
  {
    period: 'Feb 2026 — Jul 2026',
    title: 'Picker / Packer',
    org: 'PT Astro Technologies Indonesia · Pisangan, South Tangerang',
    detail:
      'Checked item type and quantity against order documents before dispatch, kept stock organised, and worked to daily targets under warehouse procedures.',
    kind: 'work',
  },
  {
    period: 'Mar 2026 — Jul 2026',
    title: 'S1 Informatics Engineering',
    org: 'Universitas Pamulang · GPA 3.6',
    detail:
      'Thesis: product recommendation in an interior catalog using Sastrawi stemming, TF-IDF, and cosine similarity.',
    kind: 'education',
  },
  {
    period: 'Jul 2026 — Jul 2029',
    title: 'Certificate of Competence: Programmer (Pemrogram)',
    org: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    detail: 'Certificate of competence in programming.',
    kind: 'certificate',
    credential: {
      issueDate: 'July 2026',
      expirationDate: 'July 2029',
      id: '62000 2519 0 0028396 2026',
      skills: [
        'Programming',
        'Object-Oriented Programming',
        'Database Management',
        'Debugging',
        'Unit Testing',
        'Software Documentation',
      ],
    },
  },
  {
    period: 'Nov 2025 — Dec 2025',
    title: 'Networking Basics',
    org: 'Cisco Networking Academy',
    detail: 'Core networking concepts: addressing, protocols, and how traffic moves between hosts and networks.',
    kind: 'certificate',
  },
  {
    period: 'Aug 2025 — Sep 2025',
    title: 'Getting Started with Data · Web Development Fundamentals',
    org: 'IBM SkillsBuild',
    detail: 'Two courses covering data fundamentals and the basics of how web applications are built.',
    kind: 'certificate',
  },
  {
    period: 'Aug 2025 — Sep 2025',
    title: 'Helper',
    org: 'PDC Production · Pamulang',
    detail: 'Supported daily production, handled materials and goods, and assisted the team with order preparation.',
    kind: 'work',
  },
  {
    period: 'Sep 2026',
    title: 'Flyering Daily Worker',
    org: 'PT Bumame Cahaya Medika · North Jakarta',
    detail: 'Distributed promotional materials in the field and spoke with the public directly.',
    kind: 'work',
  },
  {
    period: 'Dec 2025',
    title: 'TOEFL · Score 530',
    org: 'Language Center, Universitas Pamulang',
    detail: 'Valid to December 2027.',
    kind: 'certificate',
  },
  {
    period: 'Nov 2024 — Dec 2024',
    title: 'Machine Learning for Beginners',
    org: 'Dicoding',
    detail: 'Introductory machine learning course covering supervised learning and model evaluation.',
    kind: 'certificate',
  },
]
