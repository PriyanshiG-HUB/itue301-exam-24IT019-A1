# QuickBite Food Ordering System

**Repository / Root Folder:** `itue301-exam-24IT019-A1`

QuickBite is a full-stack food ordering platform designed for browsing restaurants, managing customer orders, and monitoring restaurant operations.

---

## Project Structure

```text
itue301-exam-24IT019-A1/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── RestaurantCard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AdminPanel.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── OrderPage.jsx
│   │   │   └── RestaurantsPage.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── orderController.js
│   │   └── restaurantController.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── errorHandler.js
│   │   └── requestLogger.js
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Order.js
│   │   └── Restaurant.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── restaurantRoutes.js
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## Technology Stack

- **Frontend**: React, React DOM, Vite, React Router DOM (v7), Context API
- **Backend**: Node.js, Express.js (v5)
- **Database**: MongoDB Atlas with Mongoose ODM (v9)
- **Security & Authentication**: JSON Web Tokens (JWT), bcryptjs password hashing, CORS, dotenv
- **Architecture**: MVC pattern, protected routes, lazy loading with Suspense, global request logging, structured error handling

---

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

---

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed initial database records (demo customer & sample restaurants):
   ```bash
   npm run seed
   ```
4. Start the production backend server:
   ```bash
   npm start
   ```
5. Or run with hot reload for development:
   ```bash
   npm run dev
   ```

---

## MongoDB Setup & Environment Variables

Create a `backend/.env` file based on `backend/.env.example`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

> **Note:** Real credentials in `.env` are protected by `.gitignore` and must never be committed.

---

## Demo Login Credentials

For demonstration and testing purposes, use the seeded demo customer:

- **Email:** `demo@quickbite.com`
- **Password:** `Demo12345`

*You can also click the **"⚡ Demo Login"** button on the Home Page to authenticate instantly.*

---

## REST API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Public | Authenticates customer with email & password, returns JWT token. |
| `POST` | `/api/v1/auth/register` | Public | Registers a new customer. |
| `GET` | `/api/v1/restaurants` | Public | Retrieves all restaurants from MongoDB. |
| `POST` | `/api/v1/orders` | Protected (`authGuard`) | Creates a new order for the authenticated customer. |
| `GET` | `/api/v1/orders` | Protected (`authGuard`) | Retrieves orders belonging to the authenticated customer (populated). |
| `PATCH` | `/api/v1/orders/:id/status` | Protected (`authGuard`) | Updates the status of an existing order (`pending`, `preparing`, etc.). |
| `GET` | `/` | Public | Health check route (`{"message": "QuickBite API is running"}`). |

---

## Key Features & Highlights

1. **Reusable Component Architecture**: `RestaurantCard` accepts `name`, `cuisine`, `rating`, and `isOpen` props, with conditional badge rendering (`Open Now` / `Closed`).
2. **Dynamic Client-Side Search**: Restaurants page filters MongoDB data in-memory without repetitive network requests.
3. **Protected Routes & AuthContext**: Access to `/order` requires a valid JWT token; unauthenticated users are redirected to `/`.
4. **Live Controlled Form**: Order page updates an order summary card simultaneously as inputs change.
5. **Code Splitting / Lazy Loading**: `AdminPanel` is code-split via `React.lazy` and `Suspense`.
6. **Global Logging & Error Handling**: Global `requestLogger` logs formatted timestamps `[METHOD] [PATH] [TIMESTAMP]`, and `errorHandler` catches Mongoose validation/cast/duplicate key errors safely.
