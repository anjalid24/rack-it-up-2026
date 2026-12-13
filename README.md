# Paper Predictor

Paper Predictor turns a syllabus and two or three past exam papers into practice questions, a list of recurring topics with evidence, and a revision order based on estimated marks covered per hour. It's for students who need to decide what to practise first. The scores are study priorities, not predictions of what will appear or guarantees of marks.

## Run locally

1. Use Node.js 22 and run `npm install`.
2. Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to your Google AI Studio key. Never commit the key.
3. Run `npm run dev` and open `http://localhost:3000`. `npm run build` checks the production build.

Deploy on Vercel with `GEMINI_API_KEY` in the Production environment. The worked example is prewritten and does not call Gemini. A custom prediction sends the supplied text to Google Gemini, so use public papers and remove private details. Paper Predictor does not keep a database of your text. Use a separate quota-limited key for a public demo.

## Tech

Next.js App Router, React, TypeScript, Tailwind CSS, and the Gemini API. The API makes one request for structured JSON, validates the response, and sorts the revision list. There is no account or database.

AI disclosure: An AI coding assistant wrote the app code and documentation from the project brief. Gemini powers live question and revision analysis.
