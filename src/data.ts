export type Project = {
  id: string
  name: string
  category: string
  status: 'In development' | 'Commercial project' | 'Interactive demo'
  description: string
  story: string
  features: string[]
  url: string
  accent: string
  image: string
}

export type ServiceCategory = 'software' | 'hardware'

export type ServiceIconKey =
  | 'layers'
  | 'globe'
  | 'workflow'
  | 'chart'
  | 'smartphone'
  | 'cpu'
  | 'monitor'
  | 'sparkles'

export type Service = {
  id: string
  category: ServiceCategory
  icon: ServiceIconKey
  title: string
  availability: string
  description: string
  items: string[]
}

export const projects: Project[] = [
  {
    id: 'vontrade',
    name: 'VonTrade',
    category: 'Trading technology',
    status: 'In development',
    description:
      'A digital trading journal built to bring trade records and review workflows together, with MetaTrader 5 auto-sync and manual logging.',
    story:
      'Tracking trading activity across platforms can be fragmented. VonTrade is being developed as a more organized workspace for capturing and reviewing trade records. The project is in active development for real-world use.',
    features: ['MetaTrader 5 auto-sync', 'Manual trade logging', 'Trade review & exports'],
    url: 'https://vontrades.tymawan02.workers.dev/',
    accent: '#839bff',
    image: '/projects/vontrade.webp',
  },
  {
    id: 'storefront',
    name: 'The Storefront Studio',
    category: 'Commerce & reservations',
    status: 'Commercial project',
    description:
      'An online storefront for curated goods, stock availability and reservation-first preorders.',
    story:
      'The commerce experience lets customers explore products, reserve upcoming inventory and confirm availability before payment. The storefront has already generated sales.',
    features: ['Product catalogue', 'Preorder reservations', 'Order management'],
    url: 'https://the-storefront-studio-staging.saintxd-ai.workers.dev/',
    accent: '#d6a77c',
    image: '/projects/storefront.webp',
  },
  {
    id: 'fieldwise',
    name: 'Fieldwise',
    category: 'Data collection & operations',
    status: 'Interactive demo',
    description:
      'A field operations workspace for designing forms, collecting structured responses and reviewing data quality.',
    story:
      'Fieldwise explores how organizations can replace disconnected spreadsheets and paper forms with a unified collection and review workflow. The public showcase uses a local-first demo rather than shared production data.',
    features: ['Visual form studio', 'Offline collection demo', 'Review & analytics'],
    url: 'https://fieldwise-six.vercel.app/',
    accent: '#7ee8af',
    image: '/projects/fieldwise.webp',
  },
  {
    id: 'ledgerwise',
    name: 'Ledgerwise',
    category: 'Billing & client experience',
    status: 'Interactive demo',
    description:
      'A billing workspace with a live invoice studio, document templates and a branded client portal.',
    story:
      'Ledgerwise demonstrates an end-to-end billing journey, from quote preparation to invoices, recorded payments, credit notes and client-facing document downloads. The public demo does not process real payments.',
    features: ['Live invoice & quote builder', 'PDF documents', 'Local client portal'],
    url: 'https://ledgerwise-chi.vercel.app',
    accent: '#a3b8ff',
    image: '/projects/ledgerwise.webp',
  },
  {
    id: 'slotwise',
    name: 'Slotwise',
    category: 'Service business management',
    status: 'Interactive demo',
    description:
      'An appointment and booking system connecting customer reservations with staff, services and availability.',
    story:
      'Slotwise demonstrates scheduling for service businesses, with customer-facing booking and administrative tools for tracking appointments, staff and service offerings. It is a browser-local demo.',
    features: ['Booking & rescheduling', 'Calendar & availability', 'Service & team management'],
    url: 'https://slotwise-eight-black.vercel.app/',
    accent: '#9ad6b5',
    image: '/projects/slotwise.webp',
  },
  {
    id: 'stockwise',
    name: 'Stockwise',
    category: 'Inventory & sales',
    status: 'Interactive demo',
    description:
      'An integrated inventory and point-of-sale workspace that connects sales to stock changes and purchasing.',
    story:
      'Stockwise demonstrates how a business can organize products, record sales, manage suppliers and track stock movements in one workspace. The demo uses simulated transaction records.',
    features: ['Inventory tracking', 'Point of sale', 'Purchasing & reporting'],
    url: 'https://stockwise-six-peach.vercel.app',
    accent: '#82d9d6',
    image: '/projects/stockwise.webp',
  },
]

export const services: Service[] = [
  {
    id: 'custom-software',
    category: 'software',
    icon: 'layers',
    title: 'Custom software & SaaS',
    availability: 'Remote & in-person',
    description:
      'Purpose-built web applications, digital platforms and internal tools that turn your business requirements into practical software.',
    items: ['Business software', 'SaaS platforms', 'Internal management tools'],
  },
  {
    id: 'websites-ecommerce',
    category: 'software',
    icon: 'globe',
    title: 'Websites & e-commerce',
    availability: 'Remote & in-person',
    description:
      'Modern, responsive websites and online shopping experiences built around your customers and your goals.',
    items: ['Business websites', 'E-commerce solutions', 'Customer portals'],
  },
  {
    id: 'automation-integrations',
    category: 'software',
    icon: 'workflow',
    title: 'Automation & integrations',
    availability: 'Remote & in-person',
    description:
      'Reduce repetitive manual work by connecting systems, streamlining workflows and integrating the tools your organization already uses.',
    items: ['Business automation', 'API integrations', 'Workflow design'],
  },
  {
    id: 'dashboards-data',
    category: 'software',
    icon: 'chart',
    title: 'Dashboards & data systems',
    availability: 'Remote & in-person',
    description:
      'Collect, organize and make better use of operational data through clear reporting and structured workflows.',
    items: ['Custom dashboards', 'Data collection', 'Operational reporting'],
  },
  {
    id: 'mobile-support',
    category: 'software',
    icon: 'smartphone',
    title: 'Mobile & technical support',
    availability: 'Remote & in-person',
    description:
      'Mobile-oriented experiences, technical guidance and ongoing support for the digital systems your business relies on.',
    items: ['Mobile app development', 'IT consultancy', 'Software maintenance'],
  },
  {
    id: 'pc-building',
    category: 'hardware',
    icon: 'cpu',
    title: 'Custom PC building',
    availability: 'Remote & in-person',
    description:
      'Purpose-built desktop computers tailored to gaming, creative workloads or everyday performance—thoughtfully specced, cleanly assembled, cable-managed and thermally tested.',
    items: ['Gaming & workstation builds', 'Clean assembly & cable routing', 'BIOS, OS & thermal stress testing'],
  },
  {
    id: 'pc-consultations',
    category: 'hardware',
    icon: 'monitor',
    title: 'PC consultations & device sourcing',
    availability: 'Remote & in-person',
    description:
      'Clear, practical advice to help you find the right laptop, desktop, monitor or peripherals for your budget and workload—without overpaying for specs you do not need.',
    items: ['Finding appropriate devices', 'Budget & workload matching', 'Upgrade & compatibility planning'],
  },
  {
    id: 'pc-cleaning',
    category: 'hardware',
    icon: 'sparkles',
    title: 'PC cleaning & maintenance',
    availability: 'Remote & in-person',
    description:
      'Deep internal dust removal, thermal care and airflow optimization to reduce heat, quiet noisy fans and extend the lifespan of desktops and laptops.',
    items: ['Deep internal dust removal', 'Thermal paste repasting', 'Airflow & temperature tuning'],
  },
]

export const capabilities = [
  { icon: 'code', label: 'Software engineering' },
  { icon: 'cpu', label: 'Custom PC building' },
  { icon: 'workflow', label: 'Business automation' },
  { icon: 'monitor', label: 'PC consultations & device sourcing' },
  { icon: 'globe', label: 'Digital experiences' },
  { icon: 'sparkles', label: 'PC cleaning & maintenance' },
  { icon: 'chart', label: 'Data systems' },
] as const

export const EMAIL = 'kobbina078@gmail.com'
export const PHONE = '+233256290435'
export const WHATSAPP = 'https://wa.me/233256290435'
export const GITHUB = 'https://github.com/Kobby078'
export const LINKEDIN = 'https://gh.linkedin.com/in/ephraim-twum-ampofo'
export const TELEGRAM = 'https://t.me/atlasjfx'
