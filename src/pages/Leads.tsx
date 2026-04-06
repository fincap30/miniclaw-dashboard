import { UserPlus } from 'lucide-react'

const leads = [
  { id: 1, name: 'Sipho Dlamini', email: 'sipho@example.co.za', phone: '+27 82 345 6789', source: 'Phone', status: 'New', value: 'R 8 500', date: '2026-04-06' },
  { id: 2, name: 'Lerato Mokoena', email: 'lerato@mokoena.co.za', phone: '+27 83 111 2222', source: 'Website', status: 'Qualified', value: 'R 15 000', date: '2026-04-05' },
  { id: 3, name: 'Johan van der Merwe', email: 'johan@vdm.co.za', phone: '+27 84 555 9999', source: 'Referral', status: 'Proposal', value: 'R 32 000', date: '2026-04-05' },
  { id: 4, name: 'Nomsa Khumalo', email: 'nomsa@khumalo.co.za', phone: '+27 76 333 4444', source: 'Phone', status: 'Won', value: 'R 12 200', date: '2026-04-04' },
  { id: 5, name: 'Pieter Botha', email: 'pieter@botha.biz', phone: '+27 82 000 1234', source: 'Phone', status: 'Qualified', value: 'R 9 800', date: '2026-04-04' },
  { id: 6, name: 'Fatima Jacobs', email: 'fatima@jacobs.co.za', phone: '+27 83 777 8888', source: 'Email', status: 'New', value: 'R 5 500', date: '2026-04-03' },
  { id: 7, name: 'Thabo Nkosi', email: 'thabo@nkosi.co.za', phone: '+27 71 222 3333', source: 'Website', status: 'Lost', value: 'R 0', date: '2026-04-02' },
  { id: 8, name: 'Anné du Plessis', email: 'anne@duplessis.co.za', phone: '+27 84 999 0000', source: 'Referral', status: 'Proposal', value: 'R 22 000', date: '2026-04-01' },
]

const statusColor: Record<string, string> = {
  New: 'bg-blue-100 text-blue-700',
  Qualified: 'bg-yellow-100 text-yellow-700',
  Proposal: 'bg-purple-100 text-purple-700',
  Won: 'bg-green-100 text-green-700',
  Lost: 'bg-red-100 text-red-700',
}

export default function Leads() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
          <p className="text-gray-500 mt-1">Your CRM — leads captured by your AI Receptionist</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors">
          <UserPlus size={16} />
          Add Lead
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Name</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Email</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Phone</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Source</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Value</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="px-4 py-3 font-medium text-gray-900">{lead.name}</td>
                  <td className="px-4 py-3 text-gray-600">{lead.email}</td>
                  <td className="px-4 py-3 font-mono text-gray-600">{lead.phone}</td>
                  <td className="px-4 py-3 text-gray-600">{lead.source}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[lead.status] || 'bg-gray-100 text-gray-700'}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{lead.value}</td>
                  <td className="px-4 py-3 text-gray-500">{lead.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
