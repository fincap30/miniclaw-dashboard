import { Bot, CheckCircle, Edit3, Phone, Clock, Volume2 } from 'lucide-react'

const script = `Good day! Thank you for calling [Business Name]. You've reached our AI Receptionist.

I can help you with:
• Booking or rescheduling appointments
• Getting a quote or pricing information  
• Answering frequently asked questions
• Taking a message for the team

How can I assist you today?

--- If caller wants an appointment ---
Great! I'd be happy to help you book an appointment. May I have your name and preferred date and time?

--- If caller is unhappy ---
I understand your concern. Let me connect you to a team member or arrange a callback. What's the best number to reach you on?

--- Closing ---
Thank you for calling [Business Name]. Have a wonderful day!`

const stats = [
  { label: 'Total Calls Handled', value: '1 284' },
  { label: 'Avg Response Time', value: '< 1 sec' },
  { label: 'Customer Satisfaction', value: '94%' },
  { label: 'Escalations Today', value: '3' },
]

export default function AIReceptionist() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AI Receptionist</h1>
        <p className="text-gray-500 mt-1">Your always-on, AI-powered front desk</p>
      </div>

      {/* Status Banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-4 mb-6">
        <div className="relative flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
        </div>
        <div>
          <div className="font-semibold text-green-800">AI Receptionist is Active</div>
          <div className="text-sm text-green-700">Answering calls 24/7 — last call handled 2 minutes ago</div>
        </div>
        <button className="ml-auto bg-red-100 text-red-700 hover:bg-red-200 text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          Pause
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm text-center">
            <div className="text-xl font-bold text-primary">{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Script Preview */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-primary" />
              <h2 className="font-semibold text-gray-900">Call Script</h2>
            </div>
            <button className="flex items-center gap-1 text-sm text-primary hover:underline">
              <Edit3 size={14} /> Edit
            </button>
          </div>
          <div className="p-6">
            <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed bg-gray-50 rounded-lg p-4">{script}</pre>
          </div>
        </div>

        {/* Settings Panel */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Phone size={16} className="text-primary" /> Call Handling
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Answer all calls</span>
                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">Enabled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Voicemail if unanswered</span>
                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">Enabled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Human escalation</span>
                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">Enabled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">After-hours mode</span>
                <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-xs font-medium">17:00 – 08:00</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Volume2 size={16} className="text-primary" /> Voice Settings
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Voice</span>
                <span className="font-medium text-gray-900">Zara (South African English)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Language</span>
                <span className="font-medium text-gray-900">English (ZA)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tone</span>
                <span className="font-medium text-gray-900">Professional & Friendly</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock size={16} className="text-primary" /> Business Hours
            </h3>
            <div className="space-y-2 text-sm">
              {['Monday–Friday: 08:00 – 17:00', 'Saturday: 09:00 – 13:00', 'Sunday: Closed'].map((h) => (
                <div key={h} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={14} className="text-green-500" />
                  {h}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
