import { Phone, PhoneIncoming, PhoneMissed, PhoneOutgoing } from 'lucide-react'

const calls = [
  { id: 1, direction: 'inbound', caller: '+27 82 345 6789', name: 'Sipho Dlamini', duration: '4:22', date: '2026-04-06 09:14', status: 'answered', notes: 'Enquiry about pricing' },
  { id: 2, direction: 'inbound', caller: '+27 71 987 6543', name: 'Unknown', duration: '—', date: '2026-04-06 08:55', status: 'missed', notes: '' },
  { id: 3, direction: 'outbound', caller: '+27 83 111 2222', name: 'Lerato Mokoena', duration: '2:10', date: '2026-04-05 16:30', status: 'answered', notes: 'Follow-up on quote' },
  { id: 4, direction: 'inbound', caller: '+27 84 555 9999', name: 'Johan van der Merwe', duration: '6:01', date: '2026-04-05 14:12', status: 'answered', notes: 'Requested callback next week' },
  { id: 5, direction: 'inbound', caller: '+27 76 333 4444', name: 'Nomsa Khumalo', duration: '1:05', date: '2026-04-05 11:50', status: 'answered', notes: 'Appointment confirmed' },
  { id: 6, direction: 'inbound', caller: '+27 79 876 5432', name: 'Unknown', duration: '—', date: '2026-04-05 10:22', status: 'missed', notes: '' },
  { id: 7, direction: 'outbound', caller: '+27 82 000 1234', name: 'Pieter Botha', duration: '3:45', date: '2026-04-04 15:00', status: 'answered', notes: 'New lead qualified' },
  { id: 8, direction: 'inbound', caller: '+27 83 777 8888', name: 'Fatima Jacobs', duration: '2:30', date: '2026-04-04 13:30', status: 'answered', notes: 'Interested in Pro plan' },
]

const directionIcon = (direction: string, status: string) => {
  if (status === 'missed') return <PhoneMissed size={16} className="text-red-500" />
  if (direction === 'outbound') return <PhoneOutgoing size={16} className="text-blue-500" />
  return <PhoneIncoming size={16} className="text-green-500" />
}

const statusBadge = (status: string) => {
  const base = 'px-2 py-0.5 rounded-full text-xs font-medium'
  if (status === 'answered') return <span className={`${base} bg-green-100 text-green-700`}>Answered</span>
  if (status === 'missed') return <span className={`${base} bg-red-100 text-red-700`}>Missed</span>
  return <span className={`${base} bg-gray-100 text-gray-700`}>{status}</span>
}

export default function Calls() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calls</h1>
          <p className="text-gray-500 mt-1">Your call log managed by AI Receptionist</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 bg-white border border-gray-200 rounded-lg px-3 py-2">
          <Phone size={16} />
          <span>Total: {calls.length} calls</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Type</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Caller</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Name</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Duration</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Date & Time</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {calls.map((call) => (
                <tr key={call.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">{directionIcon(call.direction, call.status)}</td>
                  <td className="px-4 py-3 font-mono text-gray-700">{call.caller}</td>
                  <td className="px-4 py-3 text-gray-900">{call.name}</td>
                  <td className="px-4 py-3 text-gray-600">{call.duration}</td>
                  <td className="px-4 py-3 text-gray-500">{call.date}</td>
                  <td className="px-4 py-3">{statusBadge(call.status)}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-xs truncate">{call.notes || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
