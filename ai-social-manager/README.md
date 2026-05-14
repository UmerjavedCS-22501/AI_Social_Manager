# 🚀 AI Social Media Manager

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2014-black.svg?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791.svg?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

A production-ready SaaS platform designed to help Pakistani businesses automate and optimize their social media presence using cutting-edge AI.

## ✨ Key Features

- **🤖 AI Content Generation**: Automated post creation using Groq (Llama 3.3) tailored for the Pakistani market.
- **🎨 Image Generation**: High-quality visual assets powered by Stability AI.
- **📅 Smart Scheduler**: Plan and schedule posts across Facebook and Instagram seamlessly.
- **📱 WhatsApp Integration**: Real-time notifications and updates via Twilio WhatsApp API.
- **🔐 Secure Auth**: Robust authentication powered by Supabase.
- **💳 Local Payments**: Integration for EasyPaisa/JazzCash (manual webhook) support.

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **ORM**: SQLAlchemy with AsyncPG
- **AI Models**: Groq (Llama-3.3-70b), Stability AI
- **Task Scheduling**: APScheduler
- **Database**: Neon (PostgreSQL)

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS & Shadcn UI
- **State Management**: TanStack Query (React Query)
- **Animations**: Framer Motion
- **Auth**: Supabase Auth

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL (or Neon DB)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ai-social-manager.git
cd ai-social-manager
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/scripts/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
python db_init.py  # Initialize database
uvicorn app.main:app --reload
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env.local
# Edit .env.local with your Supabase and API details
npm run dev
```

## 🏗️ Project Structure

```
ai-social-manager/
├── backend/            # FastAPI Backend
│   ├── app/            # Application logic
│   ├── migrations/     # DB Migrations
│   └── tests/          # Pytest suite
├── frontend/           # Next.js Frontend
│   ├── app/            # Next.js App Router
│   ├── components/     # UI Components
│   └── lib/            # Utilities and API clients
└── README.md           # Project documentation
```

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---
Built with ❤️ for Pakistani Entrepreneurs.
