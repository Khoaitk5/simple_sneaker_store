# 👟 Shoe Store - ReactJS E-commerce Application

A modern shoe store e-commerce application built with ReactJS, Bootstrap, Context API, and JSON Server.

## 🚀 Features

- Browse and search products
- View product details
- Add products to cart
- Update cart quantities
- Checkout process
- Responsive design with Bootstrap

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

You need to run two servers:

### 1. Start JSON Server (API Server)
Open a terminal and run:
```bash
npm run server
```
This will start the JSON server on `http://localhost:3001`

### 2. Start React Development Server
Open another terminal and run:
```bash
npm start
```
This will start the React app on `http://localhost:3000`

## 📁 Project Structure

```
shoe-store/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── ProductCard.js
│   │   ├── ProductList.js
│   │   ├── Cart.js
│   │   └── Checkout.js
│   ├── context/
│   │   ├── StoreContext.js
│   │   └── StoreReducer.js
│   ├── services/
│   │   └── api.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Products.js
│   │   ├── ProductDetail.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   ├── assets/
│   │   └── styles/
│   │       └── main.css
│   ├── App.js
│   └── index.js
├── db.json
└── package.json
```

## 🧩 Technologies Used

- **ReactJS** - UI library
- **React Router DOM** - Routing
- **Bootstrap 5** - CSS framework
- **Context API + Reducer** - State management
- **Axios** - HTTP client
- **JSON Server** - Mock REST API

## 📝 Notes

- Make sure to run the JSON server before starting the React app
- The cart data is persisted in `db.json` via JSON Server
- Product images are loaded from Unsplash (placeholder images)

## 🎯 Available Scripts

- `npm start` - Start React development server
- `npm run server` - Start JSON Server
- `npm run build` - Build for production
- `npm test` - Run tests

