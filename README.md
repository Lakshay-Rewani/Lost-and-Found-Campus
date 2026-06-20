# Lost & Found — Campus Connect

A mobile-first web application that helps college students report lost items and post found items so that owners and finders can reconnect easily.

![Platform](https://img.shields.io/badge/Platform-Web%20(Mobile--First)-6C63FF)
![Stack](https://img.shields.io/badge/Stack-React%20%2B%20Firebase-FF6B6B)
![Status](https://img.shields.io/badge/Status-Ready-51CF66)

## ✨ Features

- **🔐 Authentication** — Email/password login & Google OAuth
- **📋 Dashboard** — Browse lost & found items with tabs
- **🔍 Search & Filter** — Search by name, location, or category
- **📸 Report Items** — Post lost or found items with image upload
- **📱 Mobile-First** — Designed to feel like a native mobile app
- **🌙 Dark Mode** — Toggle between light and dark themes
- **👤 User Profile** — View your posts and manage your account
- **🧪 Demo Mode** — Works without Firebase for instant preview

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- npm (comes with Node.js)

### Installation

```bash
# Navigate to the project directory
cd "Lost and found"

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will open at `http://localhost:5173`.

> **Note:** The app runs in **Demo Mode** by default with sample data. To use real data, configure Firebase (see below).

## 🔥 Firebase Setup (Optional)

1. Go to [Firebase Console](https://console.firebase.google.com) and create a project
2. **Add a Web App** and copy the config object
3. Open `src/firebase.js` and replace the placeholder values
4. Enable these Firebase services:
   - **Authentication** → Email/Password + Google sign-in
   - **Cloud Firestore** → Create a database
   - **Storage** → Create a storage bucket

### Firestore Security Rules (Recommended)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }
    match /items/{itemId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## 📂 Project Structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Root component with routing
├── index.css                 # Complete design system (CSS variables)
├── firebase.js               # Firebase configuration
├── contexts/
│   └── AuthContext.jsx       # Authentication state management
├── components/
│   ├── BottomNav.jsx         # Bottom navigation bar
│   ├── Layout.jsx            # App shell layout
│   ├── ItemCard.jsx          # Item preview card
│   ├── ItemForm.jsx          # Report form (shared)
│   ├── SearchBar.jsx         # Search + category filters
│   └── FloatingActionButton.jsx  # FAB with menu
├── pages/
│   ├── Login.jsx             # Login screen
│   ├── Register.jsx          # Registration screen
│   ├── Dashboard.jsx         # Home dashboard
│   ├── ReportLost.jsx        # Report lost item
│   ├── ReportFound.jsx       # Report found item
│   ├── ItemDetail.jsx        # Item detail view
│   └── Profile.jsx           # User profile
└── utils/
    └── demoData.js           # Sample data & helpers
```

## 📊 Database Schema

### Collection: `users`
| Field | Type | Description |
|-------|------|-------------|
| userId | string | Firebase UID |
| name | string | Full name |
| email | string | Email address |
| phone | string | Phone number |
| createdAt | string | ISO timestamp |

### Collection: `items`
| Field | Type | Description |
|-------|------|-------------|
| itemName | string | Name of the item |
| description | string | Detailed description |
| category | string | wallet, phone, bag, id_card, keys, electronics, other |
| type | string | "lost" or "found" |
| location | string | Where it was lost/found |
| date | string | Date (YYYY-MM-DD) |
| imageUrl | string | Firebase Storage URL |
| contact | string | Email or phone |
| userId | string | User who posted it |
| userName | string | Display name |
| createdAt | string | ISO timestamp |

## 🛠 Tech Stack

- **React 18** + Vite — Fast development & builds
- **React Router v6** — Client-side routing
- **Firebase** — Auth, Firestore, Storage
- **Lucide React** — Modern icon set
- **Vanilla CSS** — Custom design system with CSS variables

## 📱 Screens

1. **Login** — Email/password + Google sign-in
2. **Register** — Name, email, phone, password
3. **Dashboard** — Lost/Found tabs, search, filter, item cards
4. **Report Lost** — Form to submit lost item
5. **Report Found** — Form to submit found item
6. **Item Detail** — Full item view with contact buttons
7. **Profile** — User info, posts, dark mode, logout
