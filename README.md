# AI Chatbot Frontend

Next.js, TypeScript, Tailwind CSS, Zustand.

    npm install
    cp .env.example .env.local
    npm run dev

Open http://localhost:3000. Without `NEXT_PUBLIC_API_URL`, replies are mocked.

## Backend contract
`POST {NEXT_PUBLIC_API_URL}/chat` with `{ "messages": [{ "role", "content" }] }`,
responding with a plain-text stream. Allow CORS from the frontend origin.
Keep AI provider keys on the backend only.
