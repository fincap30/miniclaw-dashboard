import { ExternalLink, Phone, Calculator, TrendingDown, Scale, Globe } from 'lucide-react'

const products = [
  {
    name: 'CallSync',
    tagline: 'AI-Powered Call Management',
    description: 'Your always-on AI receptionist. Never miss a call again. CallSync answers, qualifies, and routes your calls 24/7 using advanced AI — so you can focus on running your business.',
    icon: Phone,
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600 bg-blue-100',
    url: null,
    features: ['24/7 AI answering', 'Lead capture', 'CRM integration', 'Custom scripts'],
    badge: 'Active',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    name: 'CalcMaster',
    tagline: 'Professional Calculator Suite',
    description: 'Powerful financial and business calculators for South African professionals. From bond repayments to VAT calculations, CalcMaster has every tool you need.',
    icon: Calculator,
    color: 'bg-purple-50 border-purple-200',
    iconColor: 'text-purple-600 bg-purple-100',
    url: 'https://calcmaster.io',
    features: ['Bond calculator', 'VAT calculator', 'Loan repayments', 'Salary tax'],
    badge: 'Live',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
  {
    name: 'DebtBridge',
    tagline: 'Debt Consolidation Made Simple',
    description: 'Helping South Africans get out of debt faster. DebtBridge connects you with qualified debt counsellors and provides tools to manage, track, and eliminate debt.',
    icon: TrendingDown,
    color: 'bg-orange-50 border-orange-200',
    iconColor: 'text-orange-600 bg-orange-100',
    url: 'https://debtbridge.co.za',
    features: ['Debt calculator', 'Counsellor matching', 'NCR compliant', 'ZAR focused'],
    badge: 'Live',
    badgeColor: 'bg-orange-100 text-orange-700',
  },
  {
    name: 'LegalMind',
    tagline: 'AI Legal Guidance for SA',
    description: 'Affordable access to South African legal information. LegalMind uses AI to help individuals and businesses understand their rights, draft documents, and find the right attorney.',
    icon: Scale,
    color: 'bg-red-50 border-red-200',
    iconColor: 'text-red-600 bg-red-100',
    url: 'https://legalmind.co.za',
    features: ['Legal document drafts', 'Rights information', 'Attorney directory', 'SA law focused'],
    badge: 'Live',
    badgeColor: 'bg-red-100 text-red-700',
  },
  {
    name: 'Sitewizard',
    tagline: 'Websites Built in Minutes',
    description: 'Launch a professional website for your South African business without the hassle. Sitewizard uses AI to design, build, and publish your site — with hosting included.',
    icon: Globe,
    color: 'bg-teal-50 border-teal-200',
    iconColor: 'text-teal-600 bg-teal-100',
    url: 'https://sitewizard.pro',
    features: ['AI website builder', 'SA hosting', 'Custom domains', 'SEO ready'],
    badge: 'Live',
    badgeColor: 'bg-teal-100 text-teal-700',
  },
]

export default function Products() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <p className="text-gray-500 mt-1">The MiniClaw product ecosystem — built for South African businesses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.name} className={`bg-white rounded-xl border ${product.color} shadow-sm flex flex-col`}>
            <div className="p-6 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${product.iconColor}`}>
                  <product.icon size={22} />
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${product.badgeColor}`}>
                  {product.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
              <p className="text-sm font-medium text-gray-500 mb-3">{product.tagline}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{product.description}</p>
              <ul className="space-y-1.5">
                {product.features.map((f) => (
                  <li key={f} className="text-xs text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {product.url && (
              <div className="px-6 pb-5">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                  <ExternalLink size={14} />
                  Visit {product.url.replace('https://', '')}
                </a>
              </div>
            )}
            {!product.url && (
              <div className="px-6 pb-5">
                <button className="w-full bg-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors">
                  Manage CallSync
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
