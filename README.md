# 🚗 RideShare - Ride-Hailing Service

A full-stack ride-hailing platform with Node.js/Express backend and React frontend, featuring user and driver interfaces with real-time location-based matching.

![Project Banner](https://img.shields.io/badge/Stack-MERN-blue) ![Status](https://img.shields.io/badge/Status-Prototype-yellow)

## 🎯 Features

### User Features
- 👤 User registration and authentication (JWT)
- 📍 Book rides with pickup/drop locations
- 💰 View fare estimates
- 📊 Track ride status (PENDING → ACCEPTED → ON_WAY → COMPLETED)
- 🔐 Secure authentication with HTTP-only cookies

### Driver Features
- 🚗 Driver registration with vehicle details
- 📍 Real-time location updates
- 📋 View nearby pending orders
- ✅ Accept and manage rides
- 📈 Update ride status
- 💼 Driver dashboard

### Technical Features
- 🔒 JWT authentication with access & refresh tokens
- 📍 MongoDB geospatial indexing (2dsphere)
- 🗺️ Location-based driver matching
- 🎨 Modern, responsive UI design
- ⚡ RESTful API architecture
- 🔐 Password hashing with bcrypt

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken) + bcrypt
- **Architecture:** MVC Pattern

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **Styling:** Vanilla CSS with modern design tokens

---

## 📁 Project Structure

```
2ds/
├── src/                    # Backend
│   ├── controllers/        # Business logic
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── middlewares/       # Auth middleware
│   ├── utils/             # Helper functions
│   └── database/          # DB connection
│
├── frontend/              # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   │   ├── user/      # User pages
│   │   │   └── driver/    # Driver pages
│   │   ├── context/       # Auth context
│   │   ├── services/      # API calls
│   │   └── index.css      # Global styles
│   └── package.json
│
└── package.json           # Backend dependencies
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

#### 1. Clone the repository
```bash
git clone <your-repo-url>
cd 2ds
```

#### 2. Backend Setup
```bash
# Install backend dependencies
npm install

# Create .env file
PORT=8000
MONGODB_URI=mongodb://localhost:27017/rideshare
CORS_ORIGIN=http://localhost:5173
ACCESS_TOKEN_SECRET=your_access_token_secret_here
ACCESS_TOKEN_EXPIRES_IN=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret_here
REFRESH_TOKEN_EXPIRES_IN=7d

# Start backend server
npm run dev
```

Backend will run on `http://localhost:8000`

#### 3. Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Install frontend dependencies
npm install

# Start frontend dev server
npm run dev
```

Frontend will run on `http://localhost:5173`

---

## 📡 API Endpoints

### User Endpoints
```
POST   /api/v1/user/register          # Register new user
POST   /api/v1/user/login             # User login
POST   /api/v1/user/logout            # User logout (protected)
POST   /api/v1/user/refresh           # Refresh access token
```

### Driver Endpoints
```
POST   /api/v1/driver/register-driver     # Register new driver
POST   /api/v1/driver/login-driver        # Driver login
POST   /api/v1/driver/logout-driver       # Driver logout (protected)
POST   /api/v1/driver/refresh-driver      # Refresh access token
PATCH  /api/v1/driver/update-location     # Update driver location (protected)
GET    /api/v1/driver/get-pending-order   # Get nearby pending orders (protected)
POST   /api/v1/driver/accept-order        # Accept an order (protected)
POST   /api/v1/driver/update-ride-status  # Update ride status (protected)
GET    /api/v1/driver/nearby              # Get nearby drivers
```

### Order Endpoints
```
POST   /api/v1/order/create-order     # Create new order (protected)
GET    /api/v1/order/:orderID         # Get order details (protected)
```

---

## 💻 Usage Guide

### For Users:
1. **Register** → Create an account at `/user/register`
2. **Login** → Access dashboard at `/user/dashboard`
3. **Book Ride** → Enter pickup/drop locations and fare
4. **Track** → Monitor your ride status

### For Drivers:
1. **Register** → Sign up with vehicle details at `/driver/register`
2. **Login** → Access driver dashboard at `/driver/dashboard`
3. **Go Online** → Update your location to start receiving orders
4. **Accept Rides** → View and accept nearby pending orders
5. **Manage Ride** → Update status (ON_WAY → COMPLETED)

---

## 🎨 UI Screenshots

### Home Page
Beautiful hero section with call-to-action buttons for users and drivers.

### User Dashboard
- Map view (placeholder for Google Maps integration)
- Ride booking form with coordinates
- Active ride tracking

### Driver Dashboard
- Location update interface
- Pending orders list with customer details
- Active ride management with status updates

---

## 🔒 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT access tokens (short-lived)
- ✅ JWT refresh tokens (long-lived)
- ✅ HTTP-only cookies for token storage
- ✅ CORS configuration
- ✅ Sensitive data exclusion in API responses

---

## 🚧 Roadmap / Future Enhancements

- [ ] **Real-time Updates** - Integrate WebSockets/Socket.io
- [ ] **Google Maps** - Replace placeholder with actual map integration
- [ ] **Payment Gateway** - Stripe/Razorpay integration
- [ ] **OTP Verification** - Phone number verification
- [ ] **Distance Calculation** - Auto-calculate fare based on distance
- [ ] **Ride History** - View past rides
- [ ] **Ratings & Reviews** - Driver/user rating system
- [ ] **Push Notifications** - Firebase Cloud Messaging
- [ ] **Admin Panel** - Manage users, drivers, and rides
- [ ] **Analytics Dashboard** - Metrics and insights

---

## 🐛 Known Issues (Fixed)

All critical bugs have been fixed:
- ✅ Added missing `await` keywords in geospatial queries
- ✅ Fixed wrong field name in `getPendingOrder` query
- ✅ Implemented missing `getDriverProfile` function
- ✅ Added missing `getNearbyDrivers` import

---

## 📝 Testing

### Manual Testing with Postman

1. **User Flow:**
   - Register user
   - Login user
   - Create order
   - Check order status

2. **Driver Flow:**
   - Register driver
   - Login driver
   - Update location
   - Get pending orders
   - Accept order
   - Update ride status

### Example Coordinates (Bangalore)
```javascript
// MG Road
Latitude: 12.9716
Longitude: 77.5946

// Whitefield
Latitude: 12.9698
Longitude: 77.6408
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Your Name**
- Portfolio: [your-portfolio.com](https://your-portfolio.com)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## ⭐ Show your support

Give a ⭐️ if this project helped you!

---

## 📚 What I Learned

- 🔐 JWT authentication with refresh token rotation
- 📍 MongoDB geospatial queries and 2dsphere indexing
- 🎨 Building modern, responsive React UIs
- 🏗️ MVC architecture in Node.js/Express
- 🔒 Security best practices (password hashing, HTTP-only cookies)
- 🚀 Full-stack application deployment

---

**Built with ❤️ for learning and portfolio purposes**
