# 🚀 AI Sales Auto-Pilot

**A free-tools sales system builder: capture leads, organise them in a CRM, write the cold email, and generate the automation scripts that connect it all.**

Built with **React 19**, **TypeScript**, **Vite** and the **Gemini API**, on top of Google Forms, Google Sheets and free automation tools — no paid SaaS stack.

**🔗 [Live demo](https://ai-sales-auto-pilot.vercel.app)** · `React` `TypeScript` `Gemini API` `Recharts` `Google Apps Script`

---

## The problem

A student or a solo founder wants a sales pipeline and cannot pay for HubSpot, Apollo and a dozen other subscriptions before making a single sale.

This app walks you through building the whole thing with free tools, and uses AI to write the parts that take the most time: the leads, the cold email, and the scripts.

## What is in it

| Section | What it does |
|---|---|
| **Lead CRM** | Leads with status, interest and budget; a lead-detail view for notes and next steps |
| **AI lead generation** | Describe a niche ("cricket academies in Lahore") and get realistic sample lead sets to work from |
| **Cold email writer** | Generates a personalised cold email per lead, written from that lead's details |
| **Apps Script generator** | Produces the Google Apps Script that connects a Google Form to a Sheet and sends the confirmation email |
| **Chatbot script generator** | Writes a niche-specific first-response chatbot script for WhatsApp or a site widget |
| **Automation toolkit** | Copy-paste deployment guides (Forms → Sheets, Apps Script, email automation) plus the generated scripts |
| **AI chat assistant** | A conversational helper for the pipeline |

## How the system fits together

```
Google Form  →  Google Sheet (the CRM)  →  Apps Script (auto-reply)
                     ↑
              this dashboard  →  AI-written cold email  →  your inbox / Gmail
```

Each step uses a free tool. The app generates the glue — the script, the email, the lead list — so you are not writing it from scratch.

## Run it locally

```bash
git clone https://github.com/alimurad-dev/ai-sales-auto-pilot.git
cd ai-sales-auto-pilot
npm install
```

Create `.env.local`:

```
GEMINI_API_KEY=your_key_here
```

```bash
npm run dev
```

## Deploy

Vercel: import the repo and set `GEMINI_API_KEY` under **Environment Variables**. The non-AI parts of the UI (CRM, guides) load fine without a key; the AI features need it.

## Project structure

```
ai-sales-auto-pilot/
├── App.tsx                  # layout and routing
├── pages/
│   ├── Dashboard.tsx
│   ├── CRM.tsx / LeadDetails.tsx
│   ├── AutomationTools.tsx  # guides + script generators
│   └── AutomationHub.tsx    # full workflow walkthrough
├── components/              # Layout, ChatAssistant
├── services/geminiService.ts # leads, emails, scripts, chat
└── types.ts
```

## Honest limitations

- Leads are **AI-generated samples**, not scraped from anywhere — you still collect real leads through your Google Form.
- CRM data lives in app state, so it resets on reload. The persistent version is the Google Sheet the guides set up.
- The generated Apps Script and chatbot scripts are starting points: you paste them into your own Google account and adjust the email text.

## Roadmap

- Save the pipeline to a real backend instead of app state
- Export leads to CSV / Google Sheets in one click
- Follow-up sequence generation with timing

## License

MIT

---

Built by [Ali Murad](https://github.com/alimurad-dev) — Python & AI developer, Lahore, Pakistan.
