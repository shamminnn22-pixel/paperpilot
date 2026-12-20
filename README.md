# 📄 PaperPilot: AI Research Assistant

PaperPilot helps students understand research papers. Upload a PDF and get
summaries, simple explanations of difficult terms, exam-style quizzes and
revision notes.

**Live demo:** https://paperpilot-drab.vercel.app
**GitHub:** https://github.com/shamminnn22-pixel/paperpilot

## Problem

Research papers are long and full of technical language. Students waste time
decoding them instead of learning from them.

## Target users

Undergraduate and postgraduate students, and anyone reading papers for the
first time.

## Features

- Upload and manage PDF papers (add, rename, search, delete)
- AI summary: problem, method, key results and limitations
- AI term explainer: ask about any difficult term, explained as the paper uses it
- AI quiz generator: exam-style questions with answers
- AI revision notes in short bullet points
- Results are saved, so reopening a paper doesn't call the AI again
- Responsive layout for desktop and mobile

## AI integration

The app uses Google Gemini (`gemini-3.8-flash`) through the `@google/genai`
SDK. The PDF is sent to Gemini from a Next.js API route
(`app/api/ai/route.js`) together with a task-specific instruction. The API key
stays on the server and is never exposed to the browser.

## Tech stack

- Next.js (App Router) and React
- Tailwind CSS
- React Context API (`createContext`, Provider, `useContext`)
- React Hooks (`useState`, `useEffect`)
- IndexedDB via `idb-keyval` for storing papers in the browser
- Fetch API for REST calls to the internal `/api/ai` endpoint
- Google Gemini API
- Deployed on Vercel

## Project structure

```
app/
  api/ai/route.js        AI endpoint
  library/page.js        paper library
  paper/[id]/page.js     paper page (wrapper)
components/              Navbar, UploadForm, PaperCard, PaperView
context/PaperContext.js  shared state and CRUD functions
```

## Concepts used

| Requirement | Where |
|---|---|
| Components, props, destructuring | `PaperCard`, `UploadForm`, `PaperView` |
| Conditional and list rendering | library grid, tabs, result box |
| Routing | `/`, `/library`, `/paper/[id]` |
| Hooks and event handling | all client components |
| Controlled forms and validation | `UploadForm`, term input |
| Context API | `PaperContext` |
| Tailwind, Flexbox, Grid, responsive | all pages |
| REST API, loading and error states | `PaperView` and `/api/ai` |
| CRUD | add, view, rename and delete papers |

## Run locally

```bash
git clone https://github.com/shamminnn22-pixel/paperpilot.git
cd paperpilot
npm install
```

Create a file named `.env.local` in the project root:

```
GEMINI_API_KEY=your_key_here
```

Then run:

```bash
npm run dev
```

Open http://localhost:3000.

## Notes and limitations

- PDFs must be under 4 MB.
- Papers are stored in your own browser, not on a server.
- Very long PDFs can take a while to process.
- Uploaded PDFs are sent to the Gemini API. Under the free tier, Google may use
  submitted content to improve its products, so avoid confidential documents.

## Screenshots


![Home](<Screenshot (445).png>)
![Library](screenshots/library.png)
![Summary](screenshots/summary.png)
![Quiz](screenshots/quiz.png)
![Mobile](screenshots/mobile.png)