# GreatBot

GreatBot is a full-stack AI agent workspace for creating specialized bots, assigning tasks, chatting interactively, browsing the web, calling APIs, generating reports, and creating images.

## Features

- User signup, login, logout, and protected routes
- Custom bots with names, descriptions, avatars, instructions, and enabled tools
- Ready-to-use bot templates for research, marketing, data analysis, coding, personal assistance, reporting, and image generation
- Background tasks with live status, execution logs, browser activity, retry, cancellation, and retry controls
- Persistent chat sessions for every bot
- Web search and Browserbase-powered page extraction
- Authenticated HTTP requests to public APIs
- Downloadable CSV, TXT, JSON, Markdown, HTML, and source-code reports
- OpenRouter image generation
- MongoDB-backed file storage and file management

## Bot Avatars

<p>
  <img src="./client/public/character_1.png" alt="Blue music bot" width="110"/>
  <img src="./client/public/character_2.png" alt="Mint plant bot" width="110"/>
  <img src="./client/public/character_3.png" alt="Orange bot" width="110"/>
  <img src="./client/public/character_4.png" alt="Purple star bot" width="110"/>
  <img src="./client/public/character_5.png" alt="Yellow flower bot" width="110"/>
  <img src="./client/public/character_6.png" alt="Pink cat bot" width="110"/>
  <img src="./client/public/character_7.png" alt="Blue cloud bot" width="110"/>
  <img src="./client/public/character_8.png" alt="Robot bot" width="110"/>
  <img src="./client/public/character_9.png" alt="Green glasses bot" width="110"/>
</p>

## Tech Stack

### Frontend

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Axios
- Lucide React
- React Hot Toast

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- JSON Web Tokens
- bcrypt
- OpenRouter AI SDK
- Browserbase and Stagehand
- Zod

## Project Structure

```text
greatbot/
├── client/                 # React and Vite frontend
│   ├── public/             # Avatars and static assets
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── utils/
└── server/                 # Express API
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── services/
```

## Prerequisites

- Node.js 20 or newer
- npm
- A MongoDB database
- OpenRouter API key
- Browserbase API key and project ID

## Environment Variables

Create `server/.env`:

```dotenv
CLIENT_URL=http://localhost:5173
PORT=3000
NODE_ENV=development
JWT_SECRET=replace_with_a_long_random_secret
MONGODB_URI=mongodb://127.0.0.1:27017/greatbot

OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL_NAME=your_openrouter_text_model
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
OPENROUTER_IMAGE_MODEL=your_openrouter_image_model

BROWSERBASE_API_KEY=your_browserbase_api_key
BROWSERBASE_PROJECT_ID=your_browserbase_project_id
```

Create `client/.env`:

```dotenv
VITE_API_BASE_URL=http://localhost:3000
```

For a Vercel deployment, set `VITE_API_BASE_URL` to the deployed server URL and set `CLIENT_URL` to the deployed client origin.

> Security: never commit real API keys or database credentials. Rotate credentials if they have already been exposed.

## Local Setup

Install and run the backend:

```powershell
cd D:\greatbot\server
npm install
npm run server
```

The API will be available at `http://localhost:3000`.

In a second terminal, install and run the frontend:

```powershell
cd D:\greatbot\client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Available Scripts

### Client

```powershell
npm run dev      # Start Vite development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
```

### Server

```powershell
npm start        # Start the Express server
npm run server   # Start the server with nodemon
```

## API Overview

All protected routes require a valid JWT stored in an HTTP-only cookie.

| Area | Base route | Purpose |
| --- | --- | --- |
| Authentication | `/api/auth` | Signup, login, logout, and current-user lookup |
| Bots | `/api/bots` | Create, list, view, and delete bots |
| Tasks | `/api/tasks` | Dashboard stats, task execution, status, retry, cancel, and delete |
| Chat | `/api/chat` | Load, send messages, and clear bot chat sessions |
| Files | `/api/files` | List, preview/download, and delete generated or uploaded files |

## Usage

1. Create an account and sign in.
2. Choose a bot template or create a custom bot.
3. Select the bot's capabilities, such as web search, browser automation, API requests, report generation, or image generation.
4. Start a chat or create a task.
5. Monitor task progress and execution logs.
6. Download generated files from the Files page.

## Deployment

The repository includes Vercel configuration for both applications:

- `client/vercel.json` rewrites frontend routes to the React entry point.
- `server/vercel.json` deploys `server.js` as a Vercel Node.js function.

Configure the environment variables in each Vercel project and update the CORS and API base URLs to match the deployed domains.
