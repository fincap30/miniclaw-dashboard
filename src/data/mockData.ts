export const businessInfo = {
  name: "Sunshine Plumbing Services",
  owner: "Johan van der Merwe",
  phone: "+27 82 345 6789",
  email: "info@sunpluming.co.za",
  address: "14 Voortrekker Road, Bellville, Cape Town, 7530",
  whatsapp: "+27 82 345 6789",
  plan: "Professional",
  aiStatus: "active" as "active" | "paused",
};

export const todayStats = {
  callsAnswered: 12,
  leadsCapured: 4,
  appointmentsBooked: 3,
  missedCalls: 2,
  avgCallDuration: "2m 34s",
  responseRate: 94,
};

export const recentActivity = [
  {
    id: 1,
    type: "call",
    caller: "Sipho Dlamini",
    number: "+27 71 234 5678",
    time: "10:45",
    duration: "3m 12s",
    outcome: "lead",
    notes: "Interested in bathroom renovation. Needs quote by Friday.",
  },
  {
    id: 2,
    type: "whatsapp",
    caller: "Maria Botha",
    number: "+27 83 456 7890",
    time: "10:22",
    duration: null,
    outcome: "appointment",
    notes: "Booked appointment for Thursday 14:00 - burst pipe fix.",
  },
  {
    id: 3,
    type: "call",
    caller: "Unknown Caller",
    number: "+27 11 000 1111",
    time: "09:58",
    duration: "1m 05s",
    outcome: "info",
    notes: "Asked about operating hours. Provided by AI.",
  },
  {
    id: 4,
    type: "voicemail",
    caller: "Priya Naidoo",
    number: "+27 72 789 0123",
    time: "09:30",
    duration: "0m 45s",
    outcome: "callback",
    notes: "Left voicemail about geyser installation pricing.",
  },
  {
    id: 5,
    type: "call",
    caller: "André Cronje",
    number: "+27 84 567 8901",
    time: "08:55",
    duration: "4m 22s",
    outcome: "lead",
    notes: "Commercial property — needs full plumbing assessment.",
  },
];

export const callLogs = [
  { id: 1, caller: "Sipho Dlamini", number: "+27 71 234 5678", date: "2026-04-06", time: "10:45", duration: "3m 12s", type: "inbound", outcome: "lead", status: "answered" },
  { id: 2, caller: "Maria Botha", number: "+27 83 456 7890", date: "2026-04-06", time: "10:22", duration: "2m 05s", type: "whatsapp", outcome: "appointment", status: "answered" },
  { id: 3, caller: "Unknown", number: "+27 11 000 1111", date: "2026-04-06", time: "09:58", duration: "1m 05s", type: "inbound", outcome: "info", status: "answered" },
  { id: 4, caller: "Priya Naidoo", number: "+27 72 789 0123", date: "2026-04-06", time: "09:30", duration: "0m 45s", type: "voicemail", outcome: "callback", status: "voicemail" },
  { id: 5, caller: "André Cronje", number: "+27 84 567 8901", date: "2026-04-06", time: "08:55", duration: "4m 22s", type: "inbound", outcome: "lead", status: "answered" },
  { id: 6, caller: "Fatima Essop", number: "+27 61 234 5678", date: "2026-04-05", time: "16:30", duration: "2m 48s", type: "inbound", outcome: "lead", status: "answered" },
  { id: 7, caller: "Thabo Mokoena", number: "+27 73 345 6789", date: "2026-04-05", time: "14:15", duration: "0m 0s", type: "inbound", outcome: "missed", status: "missed" },
  { id: 8, caller: "Susan Steyn", number: "+27 82 456 7890", date: "2026-04-05", time: "11:00", duration: "5m 10s", type: "inbound", outcome: "appointment", status: "answered" },
  { id: 9, caller: "Rajesh Pillay", number: "+27 63 567 8901", date: "2026-04-04", time: "09:20", duration: "3m 30s", type: "inbound", outcome: "lead", status: "answered" },
  { id: 10, caller: "Liezel Venter", number: "+27 71 678 9012", date: "2026-04-04", time: "15:45", duration: "1m 55s", type: "whatsapp", outcome: "info", status: "answered" },
];

export const appointments = [
  { id: 1, client: "Maria Botha", phone: "+27 83 456 7890", date: "2026-04-08", time: "14:00", service: "Burst Pipe Repair", status: "confirmed", address: "22 Oak Ave, Pinelands" },
  { id: 2, client: "Susan Steyn", phone: "+27 82 456 7890", date: "2026-04-07", time: "09:30", service: "Geyser Replacement", status: "confirmed", address: "5 Protea St, Durbanville" },
  { id: 3, client: "Sipho Dlamini", phone: "+27 71 234 5678", date: "2026-04-09", time: "11:00", service: "Bathroom Renovation Quote", status: "pending", address: "102 Main Rd, Observatory" },
  { id: 4, client: "André Cronje", phone: "+27 84 567 8901", date: "2026-04-10", time: "08:00", service: "Commercial Plumbing Assessment", status: "confirmed", address: "Industrial Park, Epping" },
  { id: 5, client: "Priya Naidoo", phone: "+27 72 789 0123", date: "2026-04-11", time: "10:00", service: "Geyser Installation", status: "pending", address: "31 Palm St, Athlone" },
];

export const leads = [
  { id: 1, name: "Sipho Dlamini", phone: "+27 71 234 5678", email: "sipho@email.com", source: "Call", date: "2026-04-06", status: "hot", service: "Bathroom Renovation", value: 15000, notes: "Needs quote by Friday" },
  { id: 2, name: "André Cronje", phone: "+27 84 567 8901", email: "acronje@biz.co.za", source: "Call", date: "2026-04-06", status: "hot", service: "Commercial Assessment", value: 45000, notes: "Commercial property in Epping" },
  { id: 3, name: "Priya Naidoo", phone: "+27 72 789 0123", email: "", source: "Voicemail", date: "2026-04-06", status: "warm", service: "Geyser Installation", value: 8500, notes: "Needs pricing info" },
  { id: 4, name: "Fatima Essop", phone: "+27 61 234 5678", email: "fatima@email.com", source: "Call", date: "2026-04-05", status: "warm", service: "Leak Detection", value: 3500, notes: "Possible kitchen leak" },
  { id: 5, name: "Rajesh Pillay", phone: "+27 63 567 8901", email: "rajesh@email.com", source: "Call", date: "2026-04-04", status: "cold", service: "Drain Cleaning", value: 1200, notes: "Not urgent, asked for quote" },
  { id: 6, name: "Liezel Venter", phone: "+27 71 678 9012", email: "liezel@email.com", source: "WhatsApp", date: "2026-04-04", status: "converted", service: "Toilet Repair", value: 850, notes: "Converted to booking" },
];

export const analyticsData = {
  weekly: [
    { day: "Mon", calls: 8, leads: 2, appointments: 1 },
    { day: "Tue", calls: 12, leads: 4, appointments: 3 },
    { day: "Wed", calls: 7, leads: 1, appointments: 2 },
    { day: "Thu", calls: 15, leads: 5, appointments: 4 },
    { day: "Fri", calls: 10, leads: 3, appointments: 2 },
    { day: "Sat", calls: 5, leads: 1, appointments: 1 },
    { day: "Sun", calls: 2, leads: 0, appointments: 0 },
  ],
  monthly: [
    { month: "Nov", calls: 210, leads: 48, appointments: 32 },
    { month: "Dec", calls: 180, leads: 41, appointments: 28 },
    { month: "Jan", calls: 220, leads: 55, appointments: 38 },
    { month: "Feb", calls: 245, leads: 62, appointments: 44 },
    { month: "Mar", calls: 268, leads: 71, appointments: 52 },
    { month: "Apr", calls: 59, leads: 15, appointments: 11 },
  ],
  callTypes: [
    { name: "Inbound", value: 68 },
    { name: "WhatsApp", value: 22 },
    { name: "Voicemail", value: 10 },
  ],
  outcomes: [
    { name: "Lead Captured", value: 35 },
    { name: "Appointment", value: 28 },
    { name: "Info Only", value: 25 },
    { name: "Missed", value: 12 },
  ],
};

export const emails = [
  { id: 1, from: "sipho.dlamini@gmail.com", subject: "Bathroom Renovation Quote Request", preview: "Hi, I called earlier about getting a quote for my bathroom...", date: "2026-04-06", time: "11:02", read: false, starred: true },
  { id: 2, from: "a.cronje@cpcorp.co.za", subject: "Commercial Plumbing - Follow Up", preview: "Dear Johan, Following up on our call this morning regarding the industrial...", date: "2026-04-06", time: "09:15", read: false, starred: false },
  { id: 3, from: "support@callsync.co.za", subject: "Your April CallSync Report is Ready", preview: "Your monthly performance report is ready to view in your dashboard...", date: "2026-04-05", time: "08:00", read: true, starred: false },
  { id: 4, from: "priya.naidoo@webmail.co.za", subject: "Geyser Installation Query", preview: "Good day, I left a voicemail earlier about getting a geyser installed...", date: "2026-04-05", time: "14:30", read: true, starred: true },
  { id: 5, from: "billing@miniclaw.co.za", subject: "Invoice #INV-2026-0403 Due", preview: "Your MiniClaw Professional plan invoice of R799/month is due...", date: "2026-04-03", time: "07:00", read: true, starred: false },
];

export const billingInfo = {
  plan: "Professional",
  price: 799,
  currency: "ZAR",
  billingCycle: "monthly",
  nextBillingDate: "2026-05-01",
  callsIncluded: 500,
  callsUsed: 268,
  whatsappIncluded: 200,
  whatsappUsed: 89,
  features: [
    "Unlimited AI Receptionist hours",
    "Up to 500 calls/month",
    "WhatsApp integration (200 msgs)",
    "Lead capture & CRM",
    "Calendar & appointment booking",
    "Email notifications",
    "Analytics & reporting",
    "Priority support",
  ],
  invoices: [
    { id: "INV-2026-0403", date: "2026-04-01", amount: 799, status: "unpaid" },
    { id: "INV-2026-0302", date: "2026-03-01", amount: 799, status: "paid" },
    { id: "INV-2026-0201", date: "2026-02-01", amount: 799, status: "paid" },
    { id: "INV-2026-0101", date: "2026-01-01", amount: 799, status: "paid" },
  ],
};

export const aiReceptionist = {
  status: "active" as "active" | "paused",
  name: "Leah",
  voice: "Professional Female (SA English)",
  greeting: "Thank you for calling Sunshine Plumbing Services. This is Leah, your AI assistant. How may I help you today?",
  script: `GREETING:
"Thank you for calling Sunshine Plumbing Services. This is Leah, your AI assistant. How may I help you today?"

IF customer needs emergency service:
→ "I understand, this is urgent. Let me get your details so our team can call you back immediately."
→ Capture: Name, phone number, address, nature of emergency

IF customer wants a quote:
→ "I'd be happy to help arrange a quote for you. Can I take your name and contact number?"
→ Ask about: Type of work needed, preferred date/time, address

IF customer asks about hours:
→ "Sunshine Plumbing is open Monday to Friday, 7am to 5pm, and Saturday 8am to 1pm. For emergencies, we are available 24/7."

IF customer wants to speak to someone:
→ "Johan is currently unavailable, but I can take a message or schedule a callback. Would that work for you?"

CLOSING:
"Thank you for calling Sunshine Plumbing Services. We'll be in touch shortly. Have a wonderful day!"`,
  businessHours: {
    monday: { open: "07:00", close: "17:00", active: true },
    tuesday: { open: "07:00", close: "17:00", active: true },
    wednesday: { open: "07:00", close: "17:00", active: true },
    thursday: { open: "07:00", close: "17:00", active: true },
    friday: { open: "07:00", close: "17:00", active: true },
    saturday: { open: "08:00", close: "13:00", active: true },
    sunday: { open: "08:00", close: "13:00", active: false },
  },
  afterHoursMessage: "Thank you for calling Sunshine Plumbing. Our office is currently closed. For emergencies, press 1. Otherwise, leave your name and number and we'll call you back the next business day.",
};
