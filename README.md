# ShopSphere — Full-Stack E-Commerce Web Application

**Author:** Pranabesh Basu  
**Capstone Track:** Week 4 – Capstone Project & Deployment (Option 1: E-Commerce Web Application)

## Links (Update after Deployment)
- **Live Frontend Deployment (Vercel):** `https://shop-sphere-ecommerce-henna.vercel.app`
- **Live Backend API (Render):** `https://shopsphere-ecommerce-i9q2.onrender.com`
- **Project Presentation:** Included in `/presentation/ShopSphere_Capstone_Presentation.pptx`

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, React Router v6, Axios, Lucide Icons
- **Backend:** Node.js, Express.js, JWT Authentication, BcryptJS
- **Database:** MongoDB Atlas with Mongoose ODM

## Core Features
1. **Product Catalog:** Dynamic product listing with real-time search and category filters.
2. **Authentication & RBAC:** Secure JWT-based registration/login with Customer (`user`) and Store Manager (`admin`) roles.
3. **Shopping Cart & Checkout:** Persistent local-storage cart state, quantity controls, and order placement with automatic stock deduction.
4. **Order Management:** Customer order history tracking and Admin order status updates (`Processing`, `Shipped`, `Delivered`, `Cancelled`).
5. **Admin Dashboard:** Full CRUD product management (Create, Read, Update, Delete) protected by admin middleware.
