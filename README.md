# Pawprint – NGO Impact Analytics Dashboard

Next.js 14 (App Router) + Tailwind CSS + Context API + REST API routes + Gemini AI.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` (free key: https://aistudio.google.com/apikey)
3. `npm run dev` then open [http://localhost:3000](http://localhost:3000)

## AI features
- **Fill from field notes**: turns pasted WhatsApp/log text into structured records.
- **AI impact report**: audience-specific summary written from live data only.

## Notes
Data lives in memory (`lib/store.js`) and resets on restart or redeploy. Swap it for Supabase/MongoDB for persistence.
