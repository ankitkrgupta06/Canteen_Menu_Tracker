# 🍽️ CaféTrack — Canteen Menu Tracker

A complete e-commerce-style canteen menu dashboard built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools — open `index.html` and go.

---

## 📁 Folder Structure

```
canteen-menu-tracker/
│
├── index.html              ← Entry point (all pages live here as <section>s)
│
├── css/
│   ├── reset.css           ← CSS reset / normalize
│   ├── variables.css       ← Design tokens (colors, fonts, spacing, shadows)
│   ├── layout.css          ← Navbar, hero, page sections, grid, modals
│   ├── components.css      ← Cards, buttons, pills, cart, inputs
│   ├── animations.css      ← Keyframe animations and staggered reveals
│   └── responsive.css      ← Breakpoints for tablet and mobile
│
├── js/
│   ├── app.js              ← Entry: DOMContentLoaded init, toast manager
│   ├── router.js           ← SPA-style page navigation, hamburger menu
│   ├── render.js           ← All DOM rendering (cards, modal, stats, countdown)
│   ├── filters.js          ← Search, category filter, sort logic
│   └── cart.js             ← Cart state, add/remove/qty, order placement
│
├── data/
│   └── menuData.js         ← All 29 menu items + category definitions + helpers
│
└── README.md
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Home Dashboard** | Hero banner with date, stats strip, specials preview, popular items, category pills |
| **Full Menu Page** | Searchable grid, category filter pills, sort (price/name/popular) |
| **Daily Specials** | Highlighted special offers with live countdown timer to midnight reset |
| **Shopping Cart** | Add/remove/change qty, GST calculation, order placement with unique Order ID |
| **Item Detail Modal** | Click any card → full details, calories, rating, type badge |
| **Responsive Design** | Mobile hamburger menu, adaptive grid, touch-friendly |
| **Animations** | Page transitions, staggered card reveals, hover effects, toast notifications |
| **Persistent Cart** | localStorage — cart survives page refresh |

---

## 🍛 Menu Categories (29 items)

- **Breakfast** — Masala Dosa, Idli Sambar, Poha, Upma, Boiled Egg, Bread Omelette
- **Lunch** — Dal Rice, Veg Thali, Chicken Curry, Paneer Butter Masala, Fish Curry, Rajma Chawal, Egg Curry
- **Snacks** — Samosa, Veg Puff, Chicken Puff, Pani Puri, Bhel Puri, Pakora Platter
- **Beverages** — Masala Chai, Filter Coffee, Lassi, Fresh Lime Soda, Mango Shake, Butter Milk
- **Desserts** — Gulab Jamun, Rasgulla, Kheer, Ice Cream

---

## 🛠️ How to Run

```bash
# Just open the file — no server needed!
open index.html

# Or use VS Code Live Server for best experience
```

---

## 🎨 Design System

- **Display Font**: Playfair Display (headings)
- **Body Font**: DM Sans (text)
- **Mono Font**: DM Mono (prices, codes)
- **Primary Color**: Warm amber `#D97706`
- **Background**: Cream `#FAF6EF`
- **Dark**: Rich brown `#2C1A0E`

---

## ➕ How to Add a New Menu Item

Open `data/menuData.js` and add to `MENU_DATA`:

```js
{
  id: 30,                          // unique number
  name: "Veg Biryani",
  category: "Lunch",               // must match CATEGORIES
  emoji: "🍚",                     // display emoji
  price: 80,
  originalPrice: 100,              // null if no discount
  calories: 550,
  type: "veg",                     // "veg" or "nonveg"
  tags: ["popular"],               // [], ["popular"], ["special"], or both
  rating: 4.5,
  desc: "Fragrant basmati rice cooked with vegetables and whole spices."
}
```

Tags explained:
- `"special"` → appears on Daily Specials page
- `"popular"` → appears on Home page popular section
- `"special"` + discounted `originalPrice` → shows sale badge

---

## 📱 Responsive Breakpoints

| Screen | Layout |
|---|---|
| > 900px | Full navbar, 4-column stats, sidebar cart summary |
| 600–900px | Hamburger nav, 2-column stats, stacked cart |
| < 600px | Single column cards, full-width buttons |
