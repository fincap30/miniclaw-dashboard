import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const monthlyData = [
  { month: 'Nov', calls: 820, leads: 210, revenue: 28000 },
  { month: 'Dec', calls: 950, leads: 270, revenue: 34000 },
  { month: 'Jan', calls: 1100, leads: 295, revenue: 38500 },
  { month: 'Feb', calls: 1050, leads: 280, revenue: 36200 },
  { month: 'Mar', calls: 1140, leads: 315, revenue: 40100 },
  { month: 'Apr', calls: 1284, leads: 347, revenue: 42800 },
]

const dailyData = [
  { day: 'Mon', calls: 180 },
  { day: 'Tue', calls: 220 },
  { day: 'Wed', calls: 195 },
  { day: 'Thu', calls: 260 },
  { day: 'Fri', calls: 240 },
  { day: 'Sat', calls: 120 },
  { day: 'Sun', calls: 69 },
]

const formatZAR = (value: number) => `R ${value.toLocaleString('en-ZA')}`

export default function Analytics() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500 mt-1">Performance overview for your business</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Total Calls (6 months)</div>
          <div className="text-2xl font-bold text-gray-900">6 344</div>
          <div className="text-xs text-green-600 mt-1">↑ 56% vs last 6m</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Total Leads (6 months)</div>
          <div className="text-2xl font-bold text-gray-900">1 717</div>
          <div className="text-xs text-green-600 mt-1">↑ 38% vs last 6m</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Total Revenue (6 months)</div>
          <div className="text-2xl font-bold text-gray-900">R 219 600</div>
          <div className="text-xs text-green-600 mt-1">↑ 47% vs last 6m</div>
        </div>
      </div>

      {/* Monthly Bar Chart */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Monthly Calls & Leads</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="calls" fill="#0066CC" name="Calls" radius={[4, 4, 0, 0]} />
            <Bar dataKey="leads" fill="#22c55e" name="Leads" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Line Chart */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Monthly Revenue (ZAR)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(v) => `R${(v/1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => formatZAR(v as number)} />
              <Line type="monotone" dataKey="revenue" stroke="#0066CC" strokeWidth={2} dot={{ r: 4 }} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Daily Calls Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Calls This Week</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="calls" fill="#0066CC" name="Calls" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
