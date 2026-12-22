# 💳 HooBank Landing Page

<p align="center">
  <img src="public/Hero.png" alt="HooBank landing page interface screenshot" />
</p>

<div align="center">

  <img src="https://img.shields.io/badge/-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/-React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/-Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/-CSS-1572B6?style=for-the-badge&logo=css&logoColor=white" alt="CSS" />

</div>

---

## 📖 Overview

> **HooBank Landing Page** is a responsive fintech website that presents a modern digital banking experience. It combines branded navigation, payment and billing highlights, customer feedback, partner logos, statistics, and calls to action in a polished single-page interface.

Built with **React 18**, **Vite**, and **Tailwind CSS 3**, the project provides a clean starting point for a banking or financial technology landing page on desktop and mobile devices.

### 🔍 What You Can Do

| Feature | Details |
| :--- | :--- |
| **Explore the Hero** | View the HooBank promotion, payment call-to-action, and discount message |
| **Review Statistics** | Browse active-user, company, and transaction metrics |
| **Discover Benefits** | Explore rewards, security, and balance-transfer features |
| **View the Product** | Review billing, card-deal, and payment highlights |
| **Read Testimonials** | Browse customer feedback and professional profiles |
| **Navigate the Page** | Use the desktop or mobile navigation menu |
| **Browse on Any Screen** | View a responsive layout with adapted spacing and controls |

### 🧭 How It Works

<table>
  <tr>
    <td width="33%" align="center">
      <h3>💳 1. Discover</h3>
      <p>Open the page and explore the HooBank hero section.</p>
    </td>
    <td width="33%" align="center">
      <h3>📊 2. Explore the Benefits</h3>
      <p>Review statistics, features, billing information, and card details.</p>
    </td>
    <td width="33%" align="center">
      <h3>🚀 3. Take Action</h3>
      <p>Select a call-to-action button and continue through the page.</p>
    </td>
  </tr>
</table>

> ⚡ **Built for a smooth experience** — React manages the component structure, Tailwind CSS creates the responsive layout, and custom CSS gradients provide the visual design.

## ✨ Features

- 📱 Responsive desktop and mobile navigation
- 💳 Banking hero artwork and promotional copy
- 📊 User, company, and transaction statistics
- 🎁 Rewards and credit-card feature highlights
- 🧾 Billing and card-deal sections
- 💬 Customer testimonial cards
- 🤝 Partner and client logos
- 🌐 Social media and organized footer navigation
- 🎨 Custom Tailwind colors, gradients, and typography
- 🖼️ Local logo, illustration, and profile assets

## 🛠️ Tech Stack

- ⚛️ React 18
- ⚡ Vite 8
- 🎨 Tailwind CSS 3
- 🧰 PostCSS
- 🎯 Autoprefixer
- 🟨 JavaScript and JSX
- 🎨 Poppins web font

## 🚀 Getting Started

### 📋 Prerequisites

- Node.js 18 or newer
- npm
- A modern browser such as Chrome, Edge, Firefox, or Safari
- Visual Studio Code or another code editor

Check the installed versions:

```bash
node --version
npm --version
```

### 📂 Open the Project

```bash
cd D:\project_hoobank
```

The project can also be opened directly through Visual Studio Code.

### 📦 Install Dependencies

Install the exact dependency versions in `package-lock.json`:

```bash
npm ci
```

Use `npm install` instead when adding or updating packages:

```bash
npm install
```

### ▶️ Run the Development Server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Vite automatically reloads the page whenever source files change. Press `Ctrl+C` to stop the server.

To use another port:

```bash
npm run dev -- --port 3000
```

### 🏗️ Build for Production

```bash
npm run build
```

The production files are generated in the `dist` directory.

### 👀 Preview the Production Build

```bash
npm run preview
```

## 🖥️ Local Preview

After starting the development server, open `http://localhost:5173` in a browser. Confirm that the navigation, hero artwork, statistics, feature cards, testimonials, partner logos, and footer render correctly.

Before finishing changes, run:

```bash
npm run build
```

## 🔗 Available Sections

| Section | Component | Description |
| :--- | :--- | :--- |
| `Navigation` | `Navbar.jsx` | HooBank logo, menu links, and mobile menu |
| `Hero` | `Hero.jsx` | Main banking promotion and getting-started control |
| `Statistics` | `Stats.jsx` | User, company, and transaction metrics |
| `Business` | `Business.jsx` | Rewards and card-benefit features |
| `Billing` | `Billing.jsx` | Payment, billing, and store imagery |
| `Card Deal` | `CardDeal.jsx` | Featured card-deal promotion |
| `Testimonials` | `Testimonials.jsx` | Customer feedback cards |
| `Partners` | `Clients.jsx` | Airbnb, Binance, Coinbase, and Dropbox logos |
| `Call to Action` | `CTA.jsx` | Final conversion prompt |
| `Footer` | `Footer.jsx` | Useful links, social links, and copyright |

## 🎨 Customization

- Update theme colors and fonts in `tailwind.config.cjs`.
- Change reusable layout styles in `src/style.js`.
- Replace images and icons in `src/assets/`.
- Replace the README preview with a preferred screenshot.
- Update page composition in `src/App.jsx`.
- Change navigation, features, statistics, feedback, and footer content in `src/constants/index.js`.
- Modify section components in `src/components/`.
- Update Tailwind breakpoints and content paths in `tailwind.config.cjs`.

## 🌐 Browser Support

- 🌐 Google Chrome
- 🔷 Microsoft Edge
- 🦊 Mozilla Firefox
- 🧭 Safari
- ⚙️ Other modern browsers with ES module support

## 🔍 Troubleshooting

> 💡 **Quick tip:** Check the terminal and browser console first. Most setup issues are related to dependencies, ports, asset paths, or Tailwind configuration.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>📦 Dependencies Cannot Be Installed</h3>
      <p><strong>Symptoms:</strong> npm reports missing packages or exits with installation errors.</p>
      <p><strong>Try this:</strong></p>
      <p>Confirm that Node.js and npm are installed, open the terminal inside the project folder, and reinstall dependencies using the package lock file.</p>
      <p>Also remove an interrupted <code>node_modules</code> folder before retrying.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🚪 Port 5173 Is Already in Use</h3>
      <p><strong>Symptoms:</strong> Vite cannot start on the default local address.</p>
      <p><strong>Try this:</strong></p>
      <p>Start the development server with port 3000 instead. Open <code>http://localhost:3000</code>, or use the alternate URL printed in the terminal.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🖼️ Images Do Not Load</h3>
      <p><strong>Symptoms:</strong> Blank image areas or broken asset icons appear in the page.</p>
      <p><strong>Check these items:</strong></p>
      <ul>
        <li>Imported asset paths match files in <code>src/assets/</code>.</li>
        <li>File and directory capitalization is exact.</li>
        <li>Vite is restarted after moving or renaming assets.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🎨 Styles Do Not Apply</h3>
      <p><strong>Symptoms:</strong> Components render without the expected colors or layout.</p>
      <p><strong>Check these items:</strong></p>
      <ul>
        <li><code>index.css</code> is imported by <code>main.jsx</code>.</li>
        <li><code>tailwind.config.cjs</code> includes the source files.</li>
        <li>The development server is running without build errors.</li>
      </ul>
    </td>
  </tr>
</table>

### ✅ Setup Health Checklist

| Check | Expected Result |
| :--- | :--- |
| 🟢 Node.js | Installed and available in the terminal |
| 🟢 npm | Installed with Node.js |
| 🟢 Dependencies | `node_modules/` is created successfully |
| 🟢 Development Server | Vite prints a local URL |
| 🟢 Browser Page | Navigation, hero, features, and footer are visible |
| 🟢 Responsive Layout | Mobile navigation and section spacing work correctly |
| 🟢 Production Build | `npm run build` finishes successfully |

## 📁 Project Structure

```text
hoobank/
├── public/
│   └── hoobank.svg
├── src/
│   ├── assets/
│   │   ├── logo.svg
│   │   ├── robot.png
│   │   ├── bill.png
│   │   ├── card.png
│   │   └── people01.png
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Business.jsx
│   │   ├── Billing.jsx
│   │   ├── CardDeal.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Clients.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   ├── constants/
│   │   └── index.js
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── style.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.cjs
├── tailwind.config.cjs
├── vite.config.js
└── README.md
```

## 🗺️ Roadmap

| Status | Planned Enhancement |
| :---: | :--- |
| 🟢 | Improve keyboard and touch navigation |
| 🟢 | Add additional accessible labels |
| 🟡 | Implement working navigation routes |
| 🟡 | Add merchandise or account detail sections |
| 🟡 | Add responsive mobile navigation |
| 🔵 | Replace placeholder content |
| 🔵 | Add automated component and end-to-end tests |

<div align="center">

**🟢 Ready to build • 🟡 In exploration • 🔵 Planned for the future**

</div>

## 📝 Development Notes

> A lightweight, component-driven HooBank interface built to stay simple, responsive, and easy to extend.

| Area | Implementation |
| :--- | :--- |
| 💳 **Content** | Banking promotion and product details are rendered in React components |
| 🎨 **Design System** | Tailwind CSS defines layouts, spacing, breakpoints, and typography |
| 🖼️ **Assets** | Illustrations, logos, icons, and profile images are stored locally |
| 📱 **Responsive Layout** | Tailwind breakpoints reorganize content across screen sizes |
| 🧩 **Architecture** | Navigation, hero, product, testimonial, and footer areas are reusable components |
| ⚡ **Build Tool** | Vite provides fast development and production builds |

<div align="center">

**Fast ⚡ • Modular 🧩 • Responsive 📱 • Easy to customize 🎨**

</div>
