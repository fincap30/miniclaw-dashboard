import { Phone, Users, Calendar, TrendingUp, CheckCircle, Clock, AlertCircle } from 'lucide-react'

const stats = [
  { label: 'Calls Answered', value: '1 284', change: '+12%', icon: Phone, color: 'bg-blue-50 text-blue-600' },
  { label: 'Leads Generated', value: '347', change: '+8%', icon: Users, color: 'bg-green-50 text-green-600' },
  { label: 'Appointments', value: '89', change: '+5%', icon: Calendar, color: 'bg-purple-50 text-purple-600' },
  { label: 'Revenue (ZAR)', value: 'R 42 800', change: '+18%', icon: TrendingUp, color: 'bg-orange-50 text-orange-600' },
]

const activity = [
  { id: 1, type: 'call', message: 'Inbound call from +27 82 345 6789 — 4 min 22 sec', time: '2 min ago', status: 'answered' },
  { id: 2, type: 'lead', message: 'New lead: Sipho Dlamini (sipho@example.co.za)', time: '14 min ago', status: 'new' },
  { id: 3, type: 'appt', message: 'Appointment booked: Lerato Mokoena — Tomorrow 10:00', time: '32 min ago', status: 'booked' },
  { id: 4, type: 'call', message: 'Missed call from +27 71 987 6543', time: '1 hr ago', status: 'missed' },
  { id: 5, type: 'lead', message: 'Lead updated: Johan van der Merwe — Qualified', time: '2 hr ago', status: 'updated' },
  { id: 6, type: 'call', message: 'Inbound call from +27 83 222 1111 — 1 min 05 sec', time: '3 hr ago', status: 'answered' },
]

const statusIcon = (status: string) => {
  if (status === 'answered' || status === 'booked' || status === 'updated') return <CheckCircle size={16} className="text-green-500" />
  if (status === 'missed') return <AlertCircle size={16} className="text-red-500" />
  return <Clock size={16} className="text-yellow-500" />
}

export default function Dashboard() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Good day, Theuns 👋</h1>
        <p className="text-gray-500 mt-1">Here's what's happening with your business today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500">{s.label}</span>
              <span className={`p-2 rounded-lg ${s.color}`}>
                <s.icon size={18} />
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{s.value}</div>
            <div className="text-sm text-green-600 font-medium mt-1">{s.change} this month</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <ul className="divide-y divide-gray-50">
            {activity.map((item) => (
              <li key={item.id} className="px-6 py-4 flex items-start gap-3">
                <div className="mt-0.5">{statusIcon(item.status)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">{item.message}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* AI Status */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">AI Receptionist Status</h2>
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-green-700">Online & Active</span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Calls today</span>
              <span className="font-medium">38</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Avg handle time</span>
              <span className="font-medium">3 min 14 sec</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Answer rate</span>
              <span className="font-medium text-green-600">98.2%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Voicemails left</span>
              <span className="font-medium">2</span>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-400 mb-2">Current Script</div>
            <div className="text-xs text-gray-600 bg-gray-50 rounded-lg p-3 leading-relaxed">
              "Thank you for calling. You've reached [Business Name]. I'm your AI assistant. How can I help you today?"
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
