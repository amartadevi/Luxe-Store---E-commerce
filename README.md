# EMBER — Luxe Store Premium E-Commerce

EMBER (Luxe Store) is a premium fashion concept store web application. Inspired by the raw textures of volcanic sands, clay minerals, and warm glowing coals, EMBER features a clean editorial layout, sophisticated typography, and organic luxury aesthetics.

---

## ✨ Features

- **Luxury Editorial Design**: Premium typography using *Playfair Display* for headlines and clean *DM Sans* for interactive elements and body text.
- **Dynamic Catalog Loading**: Express backend dynamically reads from `products.json` database on requests, immediately reflecting catalog updates.
- **31 Curated Fashion Drops**: Carefully selected premium fashion and accessory items complete with sizes, color swatches, pricing, and ratings.
- **Smooth Image Transitions**: Clean product card layout with double-image loading that triggers alternate views on hover.
- **Search and Filters**: Interactive modal search and category catalog filters (Men, Women, Accessories, Sale).
- **Persistent Utilities**: Full-featured Cart Drawer and Wishlist panel built with local state storage.
- **Dark Mode Support**: Seamless toggle between warm off-white and dark cocoa charcoal themes.
- **Mock Checkout Integration**: Complete billing checkout process that prints detailed transaction orders in terminal logs.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19, Vite, React Router DOM
- **Design & Layout**: Tailwind CSS v4 (Vanilla-based theme utilities)
- **Icons & Alerts**: Lucide React, React Hot Toast
- **Backend API**: Express.js (Node.js)
- **Process Manager**: Concurrently (runs frontend & API server together)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) installed on your system.

### Installation
1. Clone this repository to your local system.
2. Open your terminal in the project directory and run:
   ```bash
   npm install
   ```

### Running the Application
To launch the Vite development server and Express API concurrently:
```bash
npm run dev
```

The application will be hosted locally at **http://localhost:5173/**. The mock backend server runs on **http://localhost:5000/**.

---

## 📦 Database Schema

The product database is maintained inside `products.json`. All 31 fashion assets have programmatically audited and verified image URLs from the Unsplash CDN.

A typical product entry structure:
```json
{
  "id": 10,
  "title": "Minimalist Cardholder Wallet",
  "description": "Precision laser-cut full-grain Italian leather cardholder wallet...",
  "price": 48.00,
  "category": "Accessories",
  "images": [
    "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&w=800&q=80"
  ],
  "rating": {
    "rate": 4.8,
    "count": 112
  },
  "sizes": ["OS"],
  "colors": [
    { "name": "Charcoal", "value": "#1a0a00" },
    { "name": "Ember", "value": "#e8540a" }
  ],
  "isNew": false,
  "isSale": false,
  "reviews": [
    {
      "id": 1,
      "user": "Michael S.",
      "rating": 5,
      "comment": "Exactly what I wanted. Simplistic, robust stitching...",
      "date": "2026-05-24"
    }
  ]
}
```
