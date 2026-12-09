# RCK Portfolio — Front-End (UI)

A modern, responsive full-stack personal portfolio web application built with **React** and **Vite**. Designed to showcase projects, technical skills, and certifications, featuring a secure **Admin Dashboard** for dynamic content management and an integrated contact workflow.

---

## ✨ Key Features

- **Dynamic Portfolio Showcase:** Dedicated sections for projects, verified certifications, technical stack, and professional profile.
- **Admin Dashboard & Authentication:** Protected admin login (`DashBoard_Login`) and management panel (`DashBoardSection`) allowing real-time creation, updates, and deletion of portfolio entries without redeploying front-end code.
- **Interactive Contact Section:** Direct visitor messaging integrated with the back-end API.
- **Responsive & Fast UI:** Built on Vite for rapid bundling, optimized asset delivery, and seamless viewing across desktop, tablet, and mobile devices.
- **SPA Client-Side Routing:** Configured with fallback rewrites so direct URL navigation and page refreshes resolve cleanly in production.

---

## 🛠️ Tech Stack

- **Front-End Framework:** React (JSX)
- **Build Tool:** Vite
- **Styling:** CSS3 / Responsive Layout and tailwind CSS
- **API Integration:** RESTful API consumption via Environment Variables (`VITE_API_BASE_URL`)
- **Back-end Architecture:** Paired with [PortfolioRckBackend](https://github.com/RAVIchandra1705/Portfolio-Rck-Backend) (Java Spring Boot + JWT Authentication)

---

## 📁 Project Structure

```text
Portfolio-RCK-Frontend/
├── public/                 # Static public assets & SPA routing config (_redirects)
├── src/
│   ├── assets/
│   │   ├── Certificates/   # Certification previews & badges
│   │   ├── Project_Images/ # Project thumbnails & screenshots
│   │   ├── Logo.png
│   │   └── MyProfessionalPic.png
│   ├── components/         # UI Sections (Projects, ContactMe, DashBoard_Login, DashBoardSection)
│   ├── App.jsx             # Root application & routing setup
│   └── main.jsx            # Entry point
├── .env.example            # Environment variable template
├── .gitignore              # Excluded files (.env, node_modules, dist)
├── index.html              # HTML entry template
├── package.json            # Dependencies & build scripts
└── vite.config.js          # Vite configuration
