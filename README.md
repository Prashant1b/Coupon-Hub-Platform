# 🏷️ Coupon Marketplace Platform

A full-stack **Coupon Marketplace Platform** built using **MongoDB, Express.js, React.js, and Node.js (MERN Stack)**.

---

# 💡 About this Project

A full-featured web application that allows users to **buy and sell coupons securely**. This platform serves as a digital marketplace where users can list unused coupons, discover great deals, and trade coupons in a seamless, user-friendly environment.

### ✨ Features

- 🔐 Sign up with OTP verification
- 👤 Login and view all available coupons
- 📢 Post your own coupons for sale
- 🛒 Browse and buy listed coupons
- 📋 Cancel or manage your transactions

This project helped me strengthen my full-stack development skills while implementing real-world features like **OTP authentication**, **payment integration**, and **secure user authentication**.

---

# ⚡ Technologies Used

- 🍃 MongoDB
- 🚀 Express.js
- ⚛️ React.js
- 🟢 Node.js
- 🎨 Tailwind CSS
- 💳 Razorpay
- 🔑 JWT Authentication
- 📧 Nodemailer

---

# 🚦 Running the Project

## 📌 Prerequisites

Make sure you have the following installed:

- Node.js
- Vite
- MongoDB (Atlas Free Cluster or Local Database)

---

## 📁 Environment Variables

Create a `.env` file inside the backend directory and add the following variables:

```env
DATABASE_URL=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
BREVO_SENDER_NAME=CouponHub
JWT_SECRET=
PORT=3000
```

Verify the sender address or domain in Brevo before sending email. Keep the API key in the backend `.env` file and never expose it in the frontend.

---

# 🔧 Backend Setup

```bash
# Install dependencies
npm install

# Start backend server
npm run server
```

Backend will run on:

```text
http://localhost:PORT
```

---

# 💻 Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

# 📂 Project Structure

```text
coupon-marketplace-platform/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── vite.config.js
│
├── package.json
└── README.md
```

---

# 🚀 Future Improvements

- ❤️ Wishlist Feature
- ⭐ Coupon Ratings & Reviews
- 🔍 Advanced Search & Filters
- 📱 Responsive UI Enhancements
- 🔔 Real-time Notifications
- 📊 Seller Dashboard

---

# 👨‍💻 Author

**Prashant Bhardwaj**

Full Stack Developer | MERN Stack Developer

---
