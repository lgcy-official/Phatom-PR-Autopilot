<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-react/lucide/main/icons/rocket.svg" width="80" height="80" alt="PR Autopilot Logo" />
  <h1>PR Autopilot 🤖</h1>
  <p><b>AI-powered architecture reviews that fly your PRs to production.</b></p>

  <p>
    <img src="https://img.shields.io/badge/Gemini_2.5_Flash-8E75B2?style=for-the-badge&logo=google&logoColor=white" alt="Gemini" />
    <img src="https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  </p>
</div>

---

## ⚡️ The Problem
Code reviews are the #1 bottleneck in modern software engineering. 
- **Fatigue:** Senior engineers spend hours reviewing boilerplate changes.
- **Blind Spots:** Security risks and architectural flaws are easily missed in large diffs.
- **Friction:** Writing descriptive, high-quality PR summaries is tedious and often skipped.

## 🚀 The Solution: PR Autopilot
PR Autopilot isn't just a linter; it's an **AI Co-pilot for Architecture**. It understands your entire codebase context to provide deep, senior-level insights in seconds.

### ✨ Key Features
- 🔴 **Risk Scoring:** Instantly see if a PR is High, Medium, or Low risk based on its "blast radius."
- 🏢 **Architectural Insights:** AI-generated feedback on design patterns, modularity, and potential technical debt.
- 🧪 **Test Gap Detection:** Automatically identifies missing unit tests or edge cases for your specific changes.
- ✍️ **Ghost Writer (New):** Generates a "Perfect PR Description" in seconds—just copy, paste, and ship.
- 🖥️ **Dual Interface:** Use the polished **Web Dashboard** for interactive analysis or the **CLI/GitHub Action** for automated CI/CD reviews.

---

## 🛠️ Project Structure

```bash
├── 🌐 web-autopilot   # Polished Next.js 15 Web Application
└── 🤖 pr-autopilot    # CLI Tool & GitHub Action
```

---

## 🏁 Getting Started

### 1. Prerequisites
- Node.js 18+
- A Google Gemini API Key
- (Optional) A GitHub Fine-grained Personal Access Token

### 2. Running the Web Application (Recommended)
The Web UI provides the most interaction and is the best way to experience the tool.

```bash
cd web-autopilot
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Running the CLI
Perfect for quick local reviews or terminal-loving developers.

```bash
cd pr-autopilot
npm install
npm run build
node dist/index.js review <YOUR_GITHUB_PR_URL>
```

---

## 🧠 Tech Stack
- **AI Core:** Google Gemini 2.5 Flash
- **Frontend:** Next.js 15 (App Router), Framer Motion, Lucide React
- **Styling:** Tailwind CSS (Glassmorphism UI)
- **API:** Octokit (GitHub REST API)
- **Validation:** Zod (Type-safe AI responses)

---

<div align="center">
  <p>Built for the Vercel AI Hackathon • 2026</p>
</div>
