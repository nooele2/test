<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/License-Private-red" alt="Private" />
</p>

# 🍽️ Qulture Delivery App

A modern, mobile-first food delivery application built for **Qulture** — connecting customers with curated restaurant menus, real-time order tracking, and an AI-powered chat assistant.

---

## ✨ Features

| Area | Highlights |
|---|---|
| **Menu & Discovery** | Browse categories, special deals, best sellers, and AI-powered recommendations |
| **Smart Search** | Search across the entire menu in real time |
| **Cart & Checkout** | Add items, apply promo codes, and place orders seamlessly |
| **Order Tracking** | Live order status updates with detailed order history |
| **User Accounts** | Email/password & Google OAuth sign-up, email verification, password recovery |
| **Favorites** | Save and manage your favorite menu items |
| **Rewards** | Loyalty rewards program with point redemption |
| **Notifications** | In-app notification center for order updates and promos |
| **AI Chat** | Built-in chat assistant with conversation history & feedback |
| **Multi-Branch** | Branch selector to browse menus from different locations |
| **Dietary Preferences** | Set dietary preferences for personalized menus |
| **i18n Ready** | Language preference support |
| **Responsive** | Fully mobile-first design with bottom navigation |

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/) with [React Router 7](https://reactrouter.com/)
- **Build Tool:** [Vite 7](https://vite.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) + component-scoped CSS
- **Icons:** [Lucide React](https://lucide.dev/)
- **HTTP Client:** [Axios](https://axios-http.com/) with JWT interceptors & automatic token refresh
- **Testing:** [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- **Linting:** [ESLint 9](https://eslint.org/) with React Hooks & React Refresh plugins

---

## 📁 Project Structure

```
src/
├── assets/             # Images and static assets
├── components/         # Reusable UI components (Header, ProductCard, Toast, etc.)
│   ├── styles/         # Component-scoped CSS
│   └── __tests__/      # Component unit tests
├── context/            # React Context providers
│   │                   #   Auth · Branch · Cart · Favorites · Toast
│   └── __tests__/      # Context unit tests
├── pages/              # Route-level page components
│   ├── styles/         # Page-scoped CSS
│   └── __tests__/      # Page tests
├── services/           # API service modules
│   │                   #   auth · branch · cart · chat · favorites
│   │                   #   menu · notification · order · rewards · user
├── utils/
│   ├── api.js          # Axios instance with auth interceptors
│   ├── constants.js    # API endpoints & config
│   └── helpers.js      # Shared utility functions
└── test/
    └── setup.js        # Vitest global setup
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9 (or your preferred package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/vetraeus/qulture-delivery-app.git
cd qulture-delivery-app

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:5000
```

> The app defaults to `http://localhost:5000` if no env variable is set.

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
npm run preview   # Preview production build locally
```

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

Tests use **Vitest** with **jsdom** and **React Testing Library**. Test files live alongside their source in `__tests__/` directories.

---

## 📡 API Overview

The app communicates with a backend API via a centralized Axios instance (`src/utils/api.js`) that:

- Attaches JWT access tokens to every request
- Automatically refreshes expired tokens using a refresh token
- Provides a clean 15-second timeout

### Key Endpoint Groups

| Group | Base Path | Description |
|---|---|---|
| Auth | `/api/auth/*` | Sign-up, login, Google OAuth, token refresh, email verification |
| Menu | `/api/menu/*` | Categories, items, special deals, best sellers, recommendations |
| Cart | `/api/cart/*` | Cart management & promo code application |
| Orders | `/api/orders/*` | Place orders, order history, recent orders |
| User | `/api/user/*` | Profile, address, dietary prefs, language |
| Chat | `/api/chat/*` | AI assistant messages, history, feedback |
| Notifications | `/api/notifications/*` | Notification feed & mark-all-read |
| Rewards | `/api/rewards/*` | Points balance & redemption |
| Branches | `/api/branches` | Available branch locations |
| Favorites | `/api/favorites` | Favorited menu items |
| Promotions | `/api/promotions` | Active promotional banners |

---

## 🔐 Authentication Flow

1. **Sign Up** → email/password or Google OAuth
2. **Email Verification** → OTP-based verification screen
3. **Login** → JWT access + refresh tokens stored in `localStorage`
4. **Auto Refresh** → Axios interceptor transparently refreshes expired tokens
5. **Logout** → Clears tokens and resets app state

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is **private** and proprietary to Qulture.
