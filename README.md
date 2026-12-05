# Tejesh Portfolio

## Run locally

Install dependencies with `npm install`, then start the frontend and contact API in separate terminals:

```sh
npm run dev
npm run dev:backend
```

The frontend runs at `http://localhost:5173` and proxies `/api` requests to the contact API on port `3001`. Check the API at `http://127.0.0.1:3001/api/health`.

Contact form submissions are appended to `server/data/submissions.jsonl`, which is ignored by Git. The API stores messages locally; it does not email them. For production, configure persistent private storage and deploy the API behind the same-origin `/api` route as the frontend.

Portfolio images, PDFs, and video are served from `public/images`, `public/documents`, and `public/videos`. Files in these folders are public. The portfolio includes only a redacted copy of the prize cheque; the original is not included.
