# BriefReady — AI-Powered Project Brief Generator

> **Turn Unclear Project Requests into Clear Project Briefs.**

BriefReady is a full-stack web application built for freelancers, developers, agencies, and small teams. Paste any raw client message (from WhatsApp, email, Slack, or chat) and BriefReady uses the **Google Gemini API** on a secure Node/Express backend to separate:

1. **Confirmed Requirements** — strictly backed by exact verbatim quotations from the original request.
2. **Unclear Requirements** — vague or subjective wording (e.g. `"modern"`, `"fast"`, `"ASAP"`) preserved verbatim with explanations of what needs clarification.
3. **Missing Information** — project-relevant gaps clearly marked as `"Not provided"`.

From there, BriefReady generates an **editable 10-section Project Brief** (missing sections default to `"To be confirmed."`), a **Deliverables Checklist** (strictly separating confirmed tasks from pending client decisions), **prioritised Client Clarification Questions**, a **side-by-side Original Request Comparison**, clipboard copy tools, and a formatted **downloadable PDF export**.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons, jsPDF
- **Backend:** Express 5 (`server/index.mjs`), `@google/genai` SDK, Zod validation
- **Storage (MVP):** In-memory session state with a clean adapter (`src/services/storage.ts`) ready for future Supabase integration

---

## Project Structure

```text
briefready/
├── server/
│   ├── index.mjs              # Express server (/api/health, /api/analyze, /api/brief)
│   ├── gemini.mjs             # Google Gemini API integration & error mapping
│   ├── schema.mjs             # Zod validation + verbatim quote verification guardrails
│   └── __tests__/
│       └── guardrails.test.mjs
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── LandingPage.tsx
│   │   ├── Dashboard.tsx
│   │   ├── AnalysisResults.tsx
│   │   ├── OriginalComparison.tsx
│   │   ├── ProjectBriefEditor.tsx
│   │   ├── DeliverablesChecklist.tsx
│   │   ├── ClarificationQuestions.tsx
│   │   ├── Footer.tsx
│   │   ├── Logo.tsx
│   │   └── Toast.tsx
│   ├── data/
│   │   └── demoSamples.ts     # Clearly labelled Demo Mode data (never used as API fallback)
│   ├── services/
│   │   ├── api.ts             # Frontend API client
│   │   └── storage.ts         # Session storage adapter (Supabase-ready)
│   ├── types/
│   │   └── briefready.ts
│   ├── utils/
│   │   └── formatters.ts      # Clipboard formatters & jsPDF export
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 1. Install Dependencies

Make sure you have **Node.js 20+** (Node 24 recommended) and **npm** installed.

```bash
cd briefready
npm install
```

---

## 2. Configure the Google Gemini API Key

1. Get a free or paid API key from [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*
3. Open `.env` and add your key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key
   GEMINI_MODEL=gemini-2.5-flash
   PORT=3001
   ```

> **Security:** Never expose `GEMINI_API_KEY` in frontend code or commit `.env` to Git. All AI calls execute solely on the backend server (`server/gemini.mjs`).

---

## 3. Run the Application (Development)

Start both the Express API server (`http://localhost:3001`) and the Vite React frontend (`http://localhost:5173`) together:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies `/api/*` requests directly to the backend server.

---

## 4. Test the AI Functionality

1. Click **Get Started** or **Analyse a Request**.
2. Confirm the top-right status badge reads **Gemini Connected**.
   - If it says **API Key Not Configured**, verify `.env` and restart `npm run dev`.
3. Paste a real client request, for example:
   ```text
   Hi! We need a modern e-commerce website quickly to sell handmade leather bags.
   It needs payment options, user-friendly checkout, and order tracking.
   ```
4. Click **Analyse Request**.
   - Review **Confirmed Requirements** (every item cites an exact verbatim quote).
   - Review **Unclear Requirements** (`"modern"`, `"quickly"`, `"user-friendly"`, `"payment options"`).
   - Review **Missing Information** (deadline, budget, product count, courier provider, content owner).
5. Open **Side-by-Side Comparison** to cross-check highlighted phrases against the original message.
6. Click **Generate Project Brief**.
   - Verify unprovided fields (`Technical Requirements`, `Responsibilities`, `Timeline`, `Constraints`) display **`To be confirmed.`**
   - Edit any section inline, add/remove items, click **Save Changes**, or **Reset Brief**.
7. Open **Deliverables Checklist** and confirm confirmed deliverables are separated from pending client decisions. Check/uncheck items and add custom tasks.
8. Open **Client Questions**, edit or filter by priority, and test **Copy** / **Copy All Questions**.
9. Click **Export PDF** to download a formatted project brief PDF.

### Run Backend Guardrail Tests

```bash
npm run test:server
```

---

## 5. Build and Deploy (Production)

Build the optimized frontend bundle:

```bash
npm run build
```

Run the production server (Express serves both `/api/*` and the compiled `dist/` frontend on the same port):

```bash
npm start
```

### Deployment Tips (Render / Railway / Fly.io / VPS)

- Set **Build Command:** `npm install && npm run build`
- Set **Start Command:** `npm start`
- Configure environment variables on the host:
  - `GEMINI_API_KEY` (required)
  - `GEMINI_MODEL` (optional, default `gemini-2.5-flash`)
  - `PORT` (automatically provided by most platforms)

---

## Demo Mode vs Live AI

- **Live AI Analysis** is the default. If `GEMINI_API_KEY` is missing or the API fails (quota, network, invalid JSON), BriefReady displays a clear error message and **never** substitutes fake AI results.
- **Demo Mode** is explicitly labelled (`DEMO DATA — NOT GENERATED BY LIVE AI`) and only loads when you click a Demo button so you can explore the UI before configuring an API key.

---

## AI Accuracy & Human Review Rules

1. Never invent project requirements.
2. Never classify assumptions as confirmed.
3. Programmatically verify confirmed supporting quotes against the original message (`server/schema.mjs`).
4. Flag any unmatched quote or ambiguous phrase with `Needs Human Review`.
5. Keep missing details clearly marked as `Not provided` / `To be confirmed.`
6. Always review AI-generated briefs with a human before client sign-off.
