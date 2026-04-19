# PR Autopilot - Web Dashboard 🌐

This is the interactive web dashboard for PR Autopilot, built with Next.js 15 and Gemini 2.5 Flash.

## Features
- **Visual Risk Assessment**: High-fidelity UI for understanding PR blast radius.
- **Interactive Review**: Real-time analysis of architectural insights.
- **Copy-Paste Description**: AI-generated PR summaries ready for GitHub.

## Getting Started

### 1. Configure Environment
Create a `.env.local` file in this directory:
```env
GOOGLE_API_KEY=your_gemini_api_key
GITHUB_TOKEN=your_github_token (optional)
```

### 2. Install and Run
```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **AI**: Gemini 2.5 Flash
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Tailwind CSS
