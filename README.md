# KSP Crime Intelligence Platform

Vercel-ready static demo website for a Karnataka State Police crime intelligence platform.

## Features

- Secure role-based login demo for Admin, Investigation Officer, and Analyst
- Dashboard KPIs, charts, recent alerts, and AI insights
- AI investigation assistant with English/Kannada text input and voice-input placeholder
- Crime search filters with modern searchable result cards
- FIR upload, entity extraction, AI summary, and similar-case workflow mock
- Crime analytics, heatmap, prediction, explainable AI, and criminal network intelligence screens
- Early warning alerts, reports, and settings with backend integration placeholders

## Run Locally

```powershell
python -m http.server 5178 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5178/
```

You can also run with npm:

```powershell
npm run dev
```

## Deploy To Vercel

This project is configured for Vercel as a static site. Push the repository to GitHub, import it in Vercel, and deploy with the default settings.

The `vercel.json` file provides SPA-style rewrites and basic security headers.
