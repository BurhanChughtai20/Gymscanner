# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# 🏋️‍♂️ JYMScanner — Modern UI

**JYMScanner** is a modern, clean, and responsive UI project built for a gym-related platform.  
It implements **highly reusable components**, a **dynamic UI structure**, and **smooth animations** — making the codebase maintainable, scalable, and visually appealing.

---

## ⚡️ Tech Stack

This project was built using the following modern frontend technologies:

- **React** — For component-based architecture and fast rendering
- **TypeScript** — For strong typing, maintainability, and scalability
- **Tailwind CSS** — For rapid styling and fully responsive design
- **Tailwind Variants** — For consistent, configurable, and reusable component styling
- **Framer Motion** — For smooth and performant animations
- **Aceternity UI** — Prebuilt, modern UI components used as building blocks to speed up development

---

## 🧩 Project Features

### ⚛️ Reusable & Dynamic Components
- **Button Component**  
  - Built using `tailwind-variants` with multiple variants (primary, secondary, outline, etc.)
  - Props-based customization (size, color, icon support)
- **Card Component**  
  - Reusable for pricing cards, feature cards, and testimonial cards
  - Fully dynamic content through props
- **Navbar & Footer Components**  
  - Responsive, reusable across all pages
  - Navigation links rendered dynamically from an array
- **Section/Wrapper Components**  
  - Maintain layout consistency
  - Support margin, padding, and alignment through props

### 🎨 Styling & Theming
- Consistent design system using Tailwind CSS utility classes
- Style variants defined via `tailwind-variants` (DRY approach)
- Fully responsive (mobile-first) design
- Used **Aceternity UI** elements as a base and customized them with Tailwind and Variants

### ✨ Animations
- Implemented with **Framer Motion**:
  - Smooth fade-in and slide-in animations on page load
  - Subtle scale and opacity animations on hover
  - Staggered parent-child animations for sections

---

## 🧠 Architecture & Approach

- **Modular Folder Structure**  
  - `components/` — all reusable UI blocks  
  - `sections/` — logical page sections (hero, features, pricing, etc.)  
  - `lib/` — helpers, constants, configuration
- **Dynamic Rendering**  
  - Data-driven rendering (map arrays → dynamic JSX)
  - Centralized configuration for content and style variants
- **Scalable Typing**  
  - TypeScript interfaces and types used for props and data models

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

