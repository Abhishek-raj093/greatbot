<p align="center">
  <img src="Client/src/assets/Hero.png" alt="Project Banner" />
</p>

<div align="center">
    <img src="https://img.shields.io/badge/-Vite-black?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/-React-black?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logo=tailwindcss&logoColor=38B2AC" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/-Axios-black?style=for-the-badge&logo=axios&logoColor=5A29E4" alt="Axios" />
    <img src="https://img.shields.io/badge/-Node.js-black?style=for-the-badge&logo=node.js&logoColor=339933" alt="Node.js" />
    <img src="https://img.shields.io/badge/-Express.js-black?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
    <img src="https://img.shields.io/badge/-MongoDB-black?style=for-the-badge&logo=mongodb&logoColor=47A248" alt="MongoDB" />
    <img src="https://img.shields.io/badge/-Mongoose-black?style=for-the-badge&logo=mongoose&logoColor=880000" alt="Mongoose" />
    <img src="https://img.shields.io/badge/-BrowserBase-black?style=for-the-badge&logo=browserstack&logoColor=white" alt="BrowserBase" />
    <img src="https://img.shields.io/badge/-Gemini-black?style=for-the-badge&logo=google&logoColor=4285F4" alt="Gemini" />
    <img src="https://img.shields.io/badge/-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

<p align="center">
  <strong>Rank Pilot</strong> is an AI-powered SEO rank tracker that analyzes websites, monitors keyword performance, and presents insights through a modern dashboard.
</p>

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack & Documentation](#️-tech-stack--documentation)
- [📁 Project Structure](#-project-structure)
- [⚡ Getting Started](#-getting-started)
- [🔐 Environment Variables](#-environment-variables)
- [📜 Scripts](#-scripts)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

- User authentication with JWT
- SEO analysis powered by BrowserBase and Gemini AI
- Keyword rank tracking and history reporting
- Secure API backend with Express and MongoDB
- Responsive React UI with Vite and Tailwind CSS
- Background cron-based tracking for rank updates

---

## 🛠️ Tech Stack & Documentation

### **Frontend Technologies**

- **React**  
  A popular JavaScript library for building rich user interfaces.  
  [Official Documentation](https://react.dev/)

- **Vite**  
  A fast build tool and development server for modern web apps.  
  [Official Documentation](https://vitejs.dev/)

- **Tailwind CSS**  
  A utility-first CSS framework for building responsive interfaces quickly.  
  [Official Documentation](https://tailwindcss.com/)

- **Axios**  
  A promise-based HTTP client for making API requests from the frontend.  
  [Official Documentation](https://axios-http.com/docs/intro)

- **React Context API**  
  Enables global state management without deep prop drilling.  
  [Official Documentation](https://react.dev/reference/react/useContext)

---

### **Backend Technologies**

- **Node.js**  
  A JavaScript runtime for building scalable server-side applications.  
  [Official Documentation](https://nodejs.org/en/docs)

- **Express.js**  
  A minimal and flexible Node.js framework for APIs and web servers.  
  [Official Documentation](https://expressjs.com/)

- **MongoDB**  
  A document-oriented NoSQL database for flexible data storage.  
  [Official Documentation](https://www.mongodb.com/docs/)

- **Mongoose**  
  An ODM library for MongoDB with schema-based modeling.  
  [Official Documentation](https://mongoosejs.com/docs/)

- **jsonwebtoken (JWT)**  
  Used for secure authentication and token handling.  
  [Official Documentation](https://github.com/auth0/node-jsonwebtoken)

- **dotenv**  
  Loads environment variables from `.env` files into `process.env`.  
  [Official Documentation](https://github.com/motdotla/dotenv)

- **BrowserBase API**  
  Used for website scraping and page data collection.  
  [BrowserBase Documentation](https://www.browserbase.com/)

- **Gemini AI**  
  Provides AI-powered SEO analysis and content insights.  
  [Google Gemini Documentation](https://developers.generativeai.google/)

- **node-cron**  
  Runs scheduled rank tracking updates in the background.
  [Official Documentation](https://www.npmjs.com/package/node-cron)

---

## 📁 Project Structure

```text
Rank Pilot/
├── Client/         # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── assets/
│   ├── public/
│   └── ...
├── Server/         # Node.js backend
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── services/
│   └── ...
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB Atlas account or local MongoDB
- BrowserBase API key
- Gemini API key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/seo-rank-tracker.git
   cd seo-rank-tracker
   ```

2. **Install backend dependencies:**
   ```bash
   cd Server
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../Client
   npm install
   ```

4. **Configure environment variables:**
   - Create a `.env` file in `Server` and add required credentials.
   - Create a `.env` file in `Client` if you need to override `VITE_BACKEND_URL`.

5. **Start the backend:**
   ```bash
   cd ../Server
   npm run server
   ```

6. **Start the frontend:**
   ```bash
   cd ../Client
   npm run dev
   ```

7. **Open the app:**
   Visit [http://localhost:5173](http://localhost:5173)

---

## 🔐 Environment Variables

### Server (`Server/.env`)

- `PORT` – Port for the backend server (default: `5000`)
- `MONGODB_URI` – MongoDB connection string
- `JWT_SECRET` – Secret for JWT authentication
- `GEMINI_API_KEY` – API key for Google Gemini AI
- `BROWSERBASE_API_KEY` – API key for BrowserBase page scraping

### Client (`Client/.env`)

- `VITE_BACKEND_URL` – Backend API base URL (default: `http://localhost:5000`)

---

## 📜 Scripts

### Server

- `npm run start` – Start backend server
- `npm run server` – Start backend with nodemon for development

### Client

- `npm run dev` – Start frontend development server
- `npm run build` – Build frontend for production
- `npm run preview` – Preview production build locally
- `npm run lint` – Run ESLint checks

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests for bug fixes, new features, or improvements.

---

## 📄 License

This project is licensed under the MIT License.

---

**Rank Pilot** – AI-powered SEO analysis and rank tracking with React, Express, and MongoDB.
