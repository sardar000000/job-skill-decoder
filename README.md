# Job Skill Decoder

A responsive, student-friendly web app that turns a job or internship description into a plain-English role explanation, skill priorities, an interactive checklist, and a three-stage learning roadmap.

## What’s included

- Job description input with sample, clear, character count, validation, and loading states.
- Structured role explanation, responsibilities, technical skills, soft skills, qualifications, and experience notes.
- Essential / important / optional skill labels and a suggested learning order.
- Beginner, intermediate, and advanced roadmap stages with practice ideas and free learning links.
- Interactive checklist with progress saved in the browser.
- Saved analyses, copyable summary, and responsive navigation.
- A Node.js backend that calls Gemini securely when a server-side API key is configured.
- A sample preview and Gemini-powered analysis when a server-side API key is configured.

## Project structure

```text
job-skill-decoder/
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── public/
    ├── app.js
    ├── index.html
    └── styles.css
```

## Requirements

- Node.js 18 or newer (the app uses Node’s built-in `fetch`; there are no npm dependencies to install).
- Optional: a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

## Run locally

1. Open a terminal in this folder.
2. Start the app:

   ```bash
   npm start
   ```

   Or run `node server.js` directly.
3. Open **http://localhost:3000** in a browser.

Without a key, the sample preview still loads so the interface can be explored, but real analysis is disabled until `GEMINI_API_KEY` is configured.

## Enable Gemini analysis

1. Create a key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `.env.example` to a new file named `.env` in the project root.
3. Put the key in `.env`:

   ```dotenv
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   PORT=3000
   ```
4. Stop and restart the server.
5. Confirm the top-right status says **Gemini connected**, then analyze a job description.

The key is read only by `server.js`; it is never sent to or embedded in browser code. If the Gemini request fails, the app reports the error instead of displaying a substitute analysis. Keep `.env` private and do not commit it.

## How to test

1. Open the site. The Python Developer Intern sample is already loaded and a sample breakdown is displayed.
2. Click **Analyze description**. Without a key, the backend returns a configuration error; with a key, the server requests a structured analysis from Gemini.
3. Click **Use sample** to reload the example, then **Clear** to empty the input.
4. Try a different posting and analyze it. Gemini provides a context-aware explanation and learning plan.
5. Mark skills complete in **My progress**. The progress ring updates and stays saved in this browser.
6. Click **Save analysis**, open **Saved analyses** from the sidebar, then load or remove a saved item.
7. Click **Copy summary** to copy the current role breakdown.
8. Resize the browser or use a phone-sized viewport to test the responsive layout.

### Sample output for the provided posting

The default sample is labelled **Python Developer Intern** and provides a built-in interface preview. Gemini mode produces wording and estimates based on the job description submitted by the user.

## API endpoints

- `GET /api/health` — reports whether a Gemini key is configured (never returns the key).
- `POST /api/analyze` — accepts `{ "description": "..." }` and returns `{ "analysis": ..., "mode": "gemini", "note": "..." }` when Gemini is configured.

The backend limits descriptions to 12,000 characters. The response is normalized before it is sent to the UI.

## Persistence and Firebase

This prototype saves checklist progress and saved analyses to the current browser’s `localStorage`; it does not require a login and data does not sync between devices. Firebase Authentication and Cloud Firestore are not configured because they require a Firebase project and project-specific settings. They can be added later if you want account login and cloud-synced progress. Do not put service-account credentials or Gemini keys in the frontend.

## Notes for a project presentation

- The sample preview is deterministic and useful for presenting the interface.
- Gemini mode requires server internet access and a valid API key; free-tier availability and quotas depend on your Google account and current Google AI Studio terms.
- The app is a learning aid. Students should always verify requirements against the original job posting.
