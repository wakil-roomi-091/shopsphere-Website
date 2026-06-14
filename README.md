# 🛍️ ShopSphere - Full Stack E-Commerce Platform

![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

## 📋 Overview

ShopSphere is a **complete, production-ready e-commerce platform** built with the MERN stack (MongoDB, Express.js, React, Node.js). It features a fully functional admin panel, user authentication, shopping cart with database persistence, product reviews, job listings, blog system, press mentions, and much more.

**🔗 Live Demo:** Coming Soon

**📦 GitHub Repositories:**
- [Backend API](https://github.com/wakil-roomi-091/shopsphere-backend)
- [Frontend Client](https://github.com/wakil-roomi-091/shopsphere-frontend)

---

## ✨ Features

### 👤 User Features
- User registration & login with JWT authentication
- Browse products with category filtering and search
- Product detail page with image gallery and reviews
- Add/remove items from shopping cart (persists across devices)
- Wishlist functionality
- Checkout and order placement
- Order history in user profile
- Write product reviews with ratings
- Apply for job positions
- Subscribe to newsletter

### 🛍️ Shop Features
- Product catalog with categories (Women, Men, Accessories, Outerwear, Footwear, Bags)
- Advanced filtering and sorting (price, newest, featured)
- Search products by name or description
- Dynamic collections page
- Product badges (New, Sale, Best Seller)

### 👑 Admin Panel
- Dashboard with real-time stats (products, orders, revenue, users)
- Complete product management (CRUD with multiple images)
- Collection management (CRUD with image preview)
- Order management (view all, update status)
- User management (view, change role, delete)
- Job posting management (CRUD)
- Job applications review (view, update status, delete)
- Product review moderation (approve/reject/delete)
- Newsletter subscriber management (view, export CSV, delete)
- Blog article management (CRUD)
- Press mentions management (CRUD with logo strip)

### 📝 Content Management
- Dynamic blog/journal system with categories
- Press mentions page with featured logo strip
- Static pages (About, Contact, Shipping, Returns, Size Guide, Careers, Sustainability)

### 💼 Job System
- Job listings page with department filters
- Job detail page with full description and requirements
- Online job application form
- Admin panel to manage jobs and applications

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Tailwind CSS | Styling |
| React Router DOM | Routing |
| Context API | State Management (Cart, Toast) |
| Fetch API | HTTP Requests |
| Vite | Build Tool |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password Hashing |
| dotenv | Environment Variables |

---

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Git

### Backend Setup

```bash
# Clone the backend repository
git clone https://github.com/wakil-roomi-091/shopsphere-backend.git
cd shopsphere-backend

# Install dependencies
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/shopsphere" >> .env
echo "JWT_SECRET=your_jwt_secret_key" >> .env
echo "JWT_EXPIRE=30d" >> .env

# Start the server
npm run dev
