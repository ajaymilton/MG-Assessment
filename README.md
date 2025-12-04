# Chatbot UI (React + Vite)

A responsive chatbot interface built with React and Vite.
The app focuses on clean UI/UX and frontend architecture suitable for AI‑assistant or helpdesk use cases.

## Features

Modern UI:
React + Vite setup with fast HMR
Responsive layout (desktop sidebar + mobile drawer)
Utility‑class based styling (Tailwind‑style classes)

Sidebar:
App title and “+ New Chat” button
Collapsible History section (reads from localStorage)
Collapsible Settings section

Settings:
Light / Dark mode toggle (persistent)
“Stream responses” toggle (stored flag for future streaming behavior)
Clear history button (clears aiHistory + chatFiles from localStorage)

Chat Experience:
Message bubbles for user and AI
File attachment support (images / PDF / DOC / DOCX / TXT)
Auto‑growing textarea with Shift+Enter for newline and Enter to send
Initial “empty state” screen with centered input on desktop
Visualization panel area for summaries/insights under messages

API‑Ready:
All network calls routed through a single helper (sendChatToApi)
Backend base URL configurable via .env (no code change needed to point to a different server)

Getting Started

1. Prerequisites

Node.js (LTS recommended, e.g. 18+)
npm or yarn
Check versions:
bash
node -v
npm -v

2. Install Dependencies

From the project root:
bash
npm install
# or
yarn install
This installs React, Vite, react‑icons, and other dependencies defined in package.json.

## Environment Configuration (Frontend Only)

The frontend reads the backend base URL from an environment variable so it can be reused in different environments without changing code.

1. Create .env in the project root
At the same level as package.json, create:
text
.env
Add:

bash
VITE_API_BASE_URL=http://localhost:8000
The app will call VITE_API_BASE_URL + /chat when sending a message.
To point the UI at a different backend, change only this value.

After editing .env, stop and restart the dev server so Vite picks up the new value.

Running the App
Development
bash
npm run dev
# or
yarn dev
Open the URL shown in the terminal (typically http://localhost:5173).

Production Build
bash
npm run build
# or
yarn build
To preview the built app locally:

bash
npm run preview
# or
yarn preview