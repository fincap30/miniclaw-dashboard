import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Calls from './pages/Calls'
import CalendarPage from './pages/CalendarPage'
import Leads from './pages/Leads'
import Analytics from './pages/Analytics'
import AIReceptionist from './pages/AIReceptionist'
import EmailPage from './pages/EmailPage'
import Settings from './pages/Settings'
import Billing from './pages/Billing'
import Products from './pages/Products'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calls" element={<Calls />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/ai-receptionist" element={<AIReceptionist />} />
          <Route path="/email" element={<EmailPage />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </main>
    </div>
  )
}
