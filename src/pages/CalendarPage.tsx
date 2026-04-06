import { Calendar, Clock, User } from 'lucide-react'

const appointments = [
  { id: 1, title: 'Consultation — Lerato Mokoena', date: '2026-04-07', time: '10:00', duration: '30 min', type: 'Phone', status: 'Confirmed' },
  { id: 2, title: 'Site visit — Johan van der Merwe', date: '2026-04-07', time: '14:00', duration: '60 min', type: 'In-Person', status: 'Confirmed' },
  { id: 3, title: 'Follow-up — Nomsa Khumalo', date: '2026-04-08', time: '09:30', duration: '15 min', type: 'Phone', status: 'Pending' },
  { id: 4, title: 'Demo — Fatima Jacobs', date: '2026-04-09', time: '11:00', duration: '45 min', type: 'Video', status: 'Confirmed' },
  { id: 5, title: 'Proposal review — Anné du Plessis', date: '2026-04-10', time: '15:00', duration: '30 min', type: 'In-Person', status: 'Confirmed' },
]

const statusColor: Record<string, string> = {
  Confirmed: 'bg-green-100 text-green-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Cancelled: 'bg-red-100 text-red-700',
}

const typeColor: Record<string, string> = {
  Phone: 'bg-blue-100 text-blue-700',
  'In-Person': 'bg-purple-100 text-purple-700',
  Video: 'bg-teal-100 text-teal-700',
}

export default function CalendarPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-500 mt-1">Upcoming appointments booked by your AI Receptionist</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors">
          <Calendar size={16} />
          Add Appointment
        </button>
      </div>

      <div className="space-y-3">
        {appointments.map((appt) => (
          <div key={appt.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-shrink-0 text-center bg-primary-50 border border-primary-100 rounded-xl px-4 py-3 w-20">
              <div className="text-xs font-medium text-primary uppercase">
                {new Date(appt.date).toLocaleString('en-ZA', { month: 'short' })}
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {new Date(appt.date).getDate()}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 flex items-center gap-2">
                <User size={15} className="text-gray-400 flex-shrink-0" />
                {appt.title}
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock size={12} /> {appt.time} ({appt.duration})
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColor[appt.type] || 'bg-gray-100 text-gray-700'}`}>
                  {appt.type}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[appt.status] || 'bg-gray-100 text-gray-700'}`}>
                  {appt.status}
                </span>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button className="text-sm text-primary border border-primary rounded-lg px-3 py-1.5 hover:bg-primary-50 transition-colors">
                Reschedule
              </button>
              <button className="text-sm text-red-500 border border-red-200 rounded-lg px-3 py-1.5 hover:bg-red-50 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
