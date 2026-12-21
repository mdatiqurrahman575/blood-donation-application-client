# 🩸 PulseDrop — Blood Donation & Donor Management Platform (Client)

**PulseDrop** is a modern, responsive full-stack web application built with **Next.js (App Router)** that connects voluntary blood donors with patients and hospitals in urgent need across all 64 districts of Bangladesh.

🌐 **Live Site URL:** `https://blood-donation-application-client-red.vercel.app`

---

## ✨ Key Features
- **Role-Based Access Control (Admin, Donor, Volunteer):** Secure authentication powered by **BetterAuth (MongoDB Adapter)** and **JWT** with persistent sessions on page reload.
- **Donor Search & PDF Export:** Filter verified active donors by Blood Group, District, and Upazila, and export matched results as a downloadable PDF.
- **Donation Request Lifecycle:** Create, edit, delete, filter, and track blood requests across `pending`, `inprogress`, `done`, and `canceled` states.
- **Admin & Volunteer Dashboards:** Real-time statistics cards, user status/role moderation, and interactive Daily, Weekly, and Monthly request analytics charts.
- **Organization Funding (SSLCommerz):** Integrated SSLCommerz payment gateway allowing users to contribute funds and view transparent contribution logs.
- **AI Blood Donation Assistant (PulseBot):** Floating AI chatbot powered by Google Gemini answering donor eligibility, preparation, and aftercare questions.

---

## 🛠️ Tech Stack & NPM Packages Used
- **Framework:** Next.js (App Router), React, JavaScript (ES6+)
- **Styling & UI:** Tailwind CSS, ShadCn UI (`lucide-react`, `sonner`)
- **Authentication:** `better-auth`, `mongodb`
- **HTTP Client:** `axios`
- **Charts & PDF Generation:** `recharts`, `jspdf`, `jspdf-autotable`

---

## ⚙️ Environment Variables Setup
Create a `.env.local` file in the root directory and add:
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
\`\`\`
