# ResumeAI Scanner

An AI-powered resume scanner built with React and Claude (Anthropic API). Upload your resume, paste a job description, and get instant analysis of your fit, skill gaps, ATS keywords, recommendations, cover letter, interview questions, and salary estimates.

---

## Features

- **Match Score** — overall compatibility score with animated ring
- **Score Breakdown** — sub-scores for Skills, Experience, Education, Keywords
- **Skills Analysis** — matched, missing, and partial skill matches
- **ATS Keywords** — found vs. missing ATS keywords
- **Recommendations** — 6 specific, actionable improvement tips
- **AI Summary** — professional assessment of candidate fit
- **Cover Letter Generator** — tailored to the specific role
- **Interview Questions** — predicted questions with answering hints
- **Salary Estimate** — estimated range based on role and skills

---

## Quick Start

### 1. Clone and install

```bash
git clone <your-repo-url>
cd resume-scanner
npm install
```

### 2. Set up your API key

```bash
cp .env.example .env
```

Open `.env` and add your Anthropic API key:
```
REACT_APP_ANTHROPIC_API_KEY=sk-ant-...
```

Get your API key at: https://console.anthropic.com

### 3. Run the app

```bash
npm start
```

Opens at http://localhost:3000

---

## Project Structure

```
src/
├── App.jsx                    ← Root component & state management
├── App.module.css             ← App-level styles
├── index.js                   ← Entry point
├── index.css                  ← Global CSS variables & reset
├── components/
│   ├── Header.jsx             ← Top navigation bar
│   ├── Header.module.css
│   ├── InputPanel.jsx         ← Resume upload + job description inputs
│   ├── InputPanel.module.css
│   ├── FeatureChips.jsx       ← Toggle chips for analysis features
│   ├── FeatureChips.module.css
│   ├── ScoreRing.jsx          ← Animated score ring + sub-score bars
│   ├── ScoreRing.module.css
│   ├── Results.jsx            ← Tabbed results dashboard
│   └── Results.module.css
└── utils/
    └── analyzeResume.js       ← Claude API call + prompt builder
```

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

In the Vercel dashboard, add `REACT_APP_ANTHROPIC_API_KEY` as an environment variable.

### Netlify

```bash
npm run build
# Drag the build/ folder to app.netlify.com
```

Add `REACT_APP_ANTHROPIC_API_KEY` in Site Settings → Environment Variables.

---

## Customization

### Change the model
In `src/utils/analyzeResume.js`, update the `model` field:
```js
model: 'claude-opus-4-20250514',  // More powerful
model: 'claude-haiku-4-5-20251001', // Faster, cheaper
```

### Add more features
1. Add a new key to `DEFAULT_FEATURES` in `App.jsx`
2. Add a chip in `FeatureChips.jsx`
3. Update the prompt in `analyzeResume.js`
4. Render the result in `Results.jsx`

### Style customization
All colors are CSS variables in `src/index.css`. Change `--clr-accent` to rebrand the app.

---

## Security Note

The API key is used directly from the browser in this setup (fine for personal use / demos). For a production app with real users, move the API call to a backend server (Express, Next.js API routes, etc.) so the key is never exposed to clients.

---

## Tech Stack

- **React 18** — UI framework
- **CSS Modules** — scoped styles
- **Anthropic Claude API** — AI analysis engine
- **Google Fonts** — Syne + DM Sans typography

---

## License

MIT — use freely, modify as you like.
