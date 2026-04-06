import { Mail, Inbox, Send, Star, Trash2 } from 'lucide-react'

const emails = [
  { id: 1, from: 'lerato.mokoena@email.co.za', subject: 'Re: Quote for services', preview: 'Thank you for the quote. I would like to proceed with the Pro plan...', time: '09:22', read: false, starred: true },
  { id: 2, from: 'noreply@miniclaw.io', subject: 'Your April 2026 invoice is ready', preview: 'Your invoice INV-2026-04 for R 1 299 is available for download...', time: '08:00', read: true, starred: false },
  { id: 3, from: 'sipho.dlamini@example.co.za', subject: 'Enquiry about pricing', preview: 'Good day, I spoke to your AI receptionist earlier today and I am interested...', time: 'Yesterday', read: true, starred: false },
  { id: 4, from: 'info@sitewizard.pro', subject: 'Your website is live!', preview: 'Congratulations! Your Sitewizard site has been published and is now live...', time: 'Yesterday', read: true, starred: true },
  { id: 5, from: 'johan@vdm.co.za', subject: 'Proposal feedback', preview: 'Hi Theuns, I have reviewed the proposal and have a few questions...', time: '4 Apr', read: false, starred: false },
]

export default function EmailPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Email</h1>
        <p className="text-gray-500 mt-1">Business inbox connected to your MiniClaw account</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Sidebar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 space-y-1">
          {[
            { icon: Inbox, label: 'Inbox', count: 2 },
            { icon: Star, label: 'Starred', count: 2 },
            { icon: Send, label: 'Sent', count: null },
            { icon: Trash2, label: 'Trash', count: null },
          ].map(({ icon: Icon, label, count }) => (
            <button
              key={label}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${label === 'Inbox' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <span className="flex items-center gap-2">
                <Icon size={15} />
                {label}
              </span>
              {count && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${label === 'Inbox' ? 'bg-white/20 text-white' : 'bg-primary text-white'}`}>
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Email List */}
        <div className="md:col-span-3 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-100">
            {emails.map((email) => (
              <div
                key={email.id}
                className={`p-4 flex items-start gap-3 cursor-pointer hover:bg-gray-50 transition-colors ${!email.read ? 'bg-blue-50/40' : ''}`}
              >
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary text-xs font-bold flex-shrink-0 mt-0.5">
                  {email.from.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${!email.read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>
                      {email.from}
                    </span>
                    <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{email.time}</span>
                  </div>
                  <div className={`text-sm mt-0.5 ${!email.read ? 'font-medium text-gray-900' : 'text-gray-700'}`}>
                    {email.subject}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5 truncate">{email.preview}</div>
                </div>
                {email.starred && <Star size={14} className="text-yellow-400 fill-yellow-400 flex-shrink-0 mt-1" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
