# BUNNA Roastery — Specialty Coffee Website

A responsive, bilingual (Arabic RTL / English LTR) specialty coffee roastery website built with semantic HTML5, modern CSS custom properties, and zero-dependency Vanilla JavaScript. Ready for instant deployment to **Netlify**.

## Features

- **Bilingual i18n Switcher (AR / EN)**: Dynamically updates text, layout direction (`rtl` / `ltr`), and persists preference in `localStorage`.
- **Editorial Design System**: Custom warm parchment, espresso, and roasted copper theme with bespoke photography.
- **Filterable Menu & Custom Options**: Filter across Whole Beans, Espresso, Filter / V60, and Cold Brew; configure grind size and bag weight/cup size with live EGP pricing.
- **Interactive Brew Calculator & Live Timer**: Switch between V60, French Press, AeroPress, and Espresso, adjust cup count (1–6), and follow timed step-by-step instructions.
- **Persistent Shopping Bag Drawer**: Add/remove items, update quantities, free Cairo delivery progress bar, keyboard-accessible (`Esc` to close), and demo checkout confirmation.
- **Newsletter Form Validation**: Client-side email format check with accessible live feedback (`aria-live="polite"`).

## Project Structure

```text
bunna-coffee/
├── assets/
│   ├── beans.jpg
│   ├── drinks.jpg
│   ├── hero.jpg
│   └── roaster.jpg
├── index.html
├── styles.css
├── app.js
├── netlify.toml
└── README.md
```

## Deploy to Netlify

### Option 1: GitHub CI/CD (Recommended)
1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Leave the build command empty; `netlify.toml` automatically sets `publish = "."`, security headers, and caching rules.
4. Click **Deploy site**.

### Option 2: Netlify Drop (Fastest Manual)
Drag and drop the entire `bunna-coffee` folder into [app.netlify.com/drop](https://app.netlify.com/drop).

### Option 3: Netlify CLI
```bash
npx netlify-cli deploy --prod --dir=.
```

## Engineering Notes (Backend Extension Path)

This demo intentionally uses static files + `localStorage` so it deploys with zero server cost on Netlify. To upgrade it into a full-stack production store (matching the UniCare architecture style):
- Add an **ASP.NET Core Web API** + **SQL Server** backend for `Products`, `Orders`, `OrderItems`, and `NewsletterSubscribers`.
- Host the API separately (Azure App Service, Railway, or Docker VPS) and point frontend `fetch()` calls to it over HTTPS with CORS enabled.
- Add real payments via **Paymob** using server-side order creation and HMAC-verified webhooks.
