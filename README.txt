# Bundle Builder

A multi-step security-system bundle builder built with React, TypeScript, and Vite. Shoppers move through a 4-step accordion (cameras → plan → sensors → protection), see live pricing and stock-aware quantity controls, and get a running review of their system with persistence via localStorage.

## Tech Stack

- React + TypeScript + Vite (SWC)
- Tailwind CSS v4
- React Context for cart/selection state (no external state library)

## Getting Started

```bash
git clone https://github.com/MohamedGabr-34/Bundle-Builder.git
cd bundle-builder
npm install
npm run dev
```

Runs locally at `http://localhost:5173` by default.

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure