import { CreditCard, Download, CheckCircle } from 'lucide-react'

const invoices = [
  { id: 'INV-2026-04', date: '2026-04-01', amount: 'R 1 299', status: 'Paid' },
  { id: 'INV-2026-03', date: '2026-03-01', amount: 'R 1 299', status: 'Paid' },
  { id: 'INV-2026-02', date: '2026-02-01', amount: 'R 999', status: 'Paid' },
  { id: 'INV-2026-01', date: '2026-01-01', amount: 'R 999', status: 'Paid' },
]

const features = [
  'AI Receptionist — unlimited calls',
  'Lead capture & CRM',
  'Analytics dashboard',
  'Email notifications',
  'Calendar integration',
  'Priority support',
]

export default function Billing() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
        <p className="text-gray-500 mt-1">Manage your subscription and invoices</p>
      </div>

      {/* Current Plan */}
      <div className="bg-primary rounded-xl p-6 text-white mb-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="text-sm opacity-80 mb-1">Current Plan</div>
            <div className="text-2xl font-bold">Pro Plan</div>
            <div className="text-lg font-medium opacity-90 mt-1">R 1 299 / month (incl. VAT)</div>
            <div className="text-sm opacity-70 mt-2">Next billing date: 1 May 2026</div>
          </div>
          <button className="bg-white text-primary font-medium px-4 py-2 rounded-lg text-sm hover:bg-blue-50 transition-colors">
            Upgrade Plan
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-2">
          {features.map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm opacity-90">
              <CheckCircle size={14} className="opacity-80" />
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">
        <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <CreditCard size={16} className="text-primary" /> Payment Method
        </h2>
        <div className="flex items-center gap-4">
          <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm font-mono text-gray-700">
            •••• •••• •••• 4242
          </div>
          <span className="text-sm text-gray-500">Visa — expires 09/28</span>
          <button className="ml-auto text-sm text-primary hover:underline">Update</button>
        </div>
      </div>

      {/* Invoice History */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Invoice History</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left font-medium text-gray-600">Invoice</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Date</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Amount</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Download</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{inv.id}</td>
                <td className="px-4 py-3 text-gray-600">{inv.date}</td>
                <td className="px-4 py-3 font-medium text-gray-900">{inv.amount}</td>
                <td className="px-4 py-3">
                  <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">{inv.status}</span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-primary hover:underline flex items-center gap-1">
                    <Download size={14} /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
