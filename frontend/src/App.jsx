import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import RestaurantsPage from './pages/RestaurantsPage';
import OrderPage from './pages/OrderPage';
import './App.css';

// Lazy-loaded AdminPanel component
const AdminPanel = React.lazy(() => import('./pages/AdminPanel'));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/restaurants" element={<RestaurantsPage />} />

              {/* Protected Route */}
              <Route
                path="/order"
                element={
                  <ProtectedRoute>
                    <OrderPage />
                  </ProtectedRoute>
                }
              />

              {/* Lazy-Loaded Route with Suspense */}
              <Route
                path="/admin"
                element={
                  <Suspense
                    fallback={
                      <div className="suspense-fallback">
                        <p>Loading Admin Panel...</p>
                      </div>
                    }
                  >
                    <AdminPanel />
                  </Suspense>
                }
              />
            </Routes>
          </main>
          <footer className="footer-container">
            <p>
              QuickBite Food Ordering System &copy; {new Date().getFullYear()} -
              itue301 Practical Exam
            </p>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
