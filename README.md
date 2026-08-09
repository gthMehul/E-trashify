# E-Trashify - Integrated E-Waste Management & Eco-Rewards Platform

![E-Trashify Banner](https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80)

[![Live Demo](https://img.shields.io/badge/Vercel-Live%20Demo-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://e-trashify.vercel.app)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-06b6d4?style=for-the-badge&logo=github&logoColor=white)](https://github.com/gthMehul/E-trashify)

**E-Trashify** is an integrated e-waste management platform designed to solve electronic waste disposal challenges. It allows users to locate certified e-waste dump yards on an interactive map, trade reusable second-hand electronics via a marketplace, and earn redeemable credit points for eco-friendly recycling actions.

---

## 🌐 Live Demo & Repository

- 🚀 **Live Web App**: [https://e-trashify.vercel.app](https://e-trashify.vercel.app)
- 🐙 **GitHub Repository**: [https://github.com/gthMehul/E-trashify](https://github.com/gthMehul/E-trashify)

---

## 🌟 Key Features

### 1. 🗺 Interactive Dump-Yard Locator Map
- **Powered by Leaflet.js & OpenStreetMap**: High-performance interactive map with custom dark tiles and glowing emerald eco-markers.
- **Certified Recycling Depots Directory**: Geolocation markers with detailed center info, operating hours, telephone, ratings, and accepted materials.
- **Real-Time Material Filters & Search**: Filter dump yards by accepted waste categories (*Laptops, Smartphones, Batteries, Circuit Boards, Large Appliances, Solar Panels*).
- **Direct Disposal Logging**: Quick action popups on map markers to instantly log e-waste recycling submissions.

### 2. 🛒 Second-Hand Electronics Marketplace
- **Circular Economy Platform**: List reusable e-waste or working second-hand electronics for sale or free donation.
- **Search & Category Filtering**: Filter by Laptops, Tablets, Audio, Gaming, Components, or Free Donations.
- **Modal Seller Contact**: Secure buyer-to-seller contact details modal with safety tips.
- **Post Item Form**: Create new listings with custom titles, prices, condition tags (*Like New, Good, Fair, Parts Only*), and photos.

### 3. 🎁 Credit Points & Rewards Engine
- **Disposal Request Logging**: Log your recycling weight (in kg) at any certified center.
- **Dynamic Point Calculator**: Automated rate multiplier based on e-waste category:
  - *Circuit Boards & PCBs*: 60 pts/kg
  - *Laptops & PCs*: 50 pts/kg
  - *Smartphones & Tablets*: 40 pts/kg
  - *Batteries & Power Banks*: 35 pts/kg
  - *Monitors & TVs*: 25 pts/kg
  - *Large Appliances*: 20 pts/kg
- **Rewards Store**: Redeem earned credit points for Amazon gift cards, iFixit repair credits, green tech discounts, or tree-planting certificates.
- **Atomic Transaction Ledger**: Real-time update of credit point balance with immutable transaction history and disposal audit logs.

### 4. 🤖 AI Recycling Assistant ("E-EcoBot")
- **Embedded Floating AI Chatbot**: Instant answers regarding e-waste categorization, battery disposal safety, data sanitization steps, and point calculation rules.
- **Quick Reply Chips**: One-tap quick question shortcuts.

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3 (Emerald Eco-Dark Glassmorphism Design System), JavaScript ES6+
- **Interactive Mapping**: Leaflet.js 1.9.4 + CartoDB Dark Matter / OpenStreetMap tiles
- **State & Data Layer**: Client-side LocalStorage DB Service (`db.js`) with initial seed data

---

## 📁 File Structure

```
E-trashify/
├── index.html              # Main Landing Page, Interactive Leaflet Map & Dump Yard Locator
├── marketplace.html        # Buy/Sell/Donate Second-Hand Electronics Platform
├── rewards.html            # User Profile Dashboard, Disposal Logging & Rewards Store
├── static/
│   ├── css/
│   │   └── style.css       # Emerald Eco-Dark Glassmorphism UI Design System
│   └── js/
│       ├── db.js           # LocalStorage DB service, atomic ledger & seed data generator
│       ├── map.js          # Leaflet.js map controller & interactive marker filtering
│       └── main.js         # App controller, auth state, marketplace, rewards & AI Chatbot
├── vercel.json             # Vercel static deployment configuration
└── README.md               # Comprehensive documentation
```

---

## 🚀 How to Run Locally

Since E-Trashify is built as a pure web application, no server installation or database setup is required.

### Method 1: Open Directly in Browser
Simply double-click `index.html` or drag it into any modern web browser (*Chrome, Edge, Firefox, Safari*).

### Method 2: Local Web Server (Recommended)
Using any lightweight local server:

**Using Python:**
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

**Using Node `npx serve`:**
```bash
npx serve .
```

---

## 🔒 Security & Privacy Notice
All user data and transactions are stored locally in your browser's `localStorage` sandbox. No external API keys or paid credentials are required.

---

*Designed & Developed for Sustainable E-Waste Recycling.*
