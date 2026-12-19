# 🛒 Microservices E-commerce — Next.js + Django

> 🇫🇷 Boutique en ligne complète en architecture microservices : catalogue de produits servi par une API Django REST, front-end Next.js/React avec inscription, connexion, panier, paiement, livraison et historique des commandes (MongoDB).

A full online store split into independent services:

| Service | Tech | Responsibility |
|---|---|---|
| **Product catalog API** | Django · Django REST Framework · SQLite | Products (name, description, type, price, stock) |
| **Web front end + user/order API** | Next.js (App Router) · React · Tailwind CSS | Pages, cart, checkout and API routes |
| **User & order store** | MongoDB · Mongoose | Accounts (bcrypt-hashed passwords) and orders |

## ✨ Features
- Product catalog fetched from the Django REST API
- Sign up / log in with **bcrypt** password hashing
- Shopping cart, checkout, delivery step and confirmation
- Order history per user
- Animations (Framer Motion) and toast notifications

## ▶️ Run it locally
**1. Product API (Django)**
```bash
cd ecommerce_backend
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver        # http://127.0.0.1:8000
```

**2. Front end (Next.js)** — requires a local MongoDB
```bash
cd ecommerce-frontend
npm install
npm run dev                       # http://localhost:3000
```

Optional environment variables: `MONGODB_URI` (default `mongodb://127.0.0.1:27017/ecommerce`), `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`.

## 🛠️ Stack
Next.js 16 · React 19 · Tailwind CSS · Django · Django REST Framework · MongoDB · Mongoose · bcrypt

---
School project, *Introduction to Distributed Programming*, Collège La Cité (2026) · 🌐 [yannkwuimi.com](https://www.yannkwuimi.com)
