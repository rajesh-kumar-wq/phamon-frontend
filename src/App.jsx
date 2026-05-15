import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/common/Header.jsx'
import Footer from './components/common/Footer.jsx'
import ProtectedRoute from './components/common/ProtectedRoute.jsx'

import LandingPage from './pages/customer/LandingPage.jsx'
import ProductListingPage from './pages/customer/ProductListingPage.jsx'
import ProductDetailPage from './pages/customer/ProductDetailPage.jsx'
import CartPage from './pages/customer/CartPage.jsx'
import CheckoutPage from './pages/customer/CheckoutPage.jsx'
import PaymentStatusPage from './pages/customer/PaymentStatusPage.jsx'
import OrderHistoryPage from './pages/customer/OrderHistoryPage.jsx'
import OrderDetailPage from './pages/customer/OrderDetailPage.jsx'
import ReturnRequestPage from './pages/customer/ReturnRequestPage.jsx'

import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage.jsx'

import VendorLoginPage from './pages/vendor/VendorLoginPage.jsx'
import VendorRegisterPage from './pages/vendor/VendorRegisterPage.jsx'
import VendorKYCPage from './pages/vendor/VendorKYCPage.jsx'
import VendorDashboard from './pages/vendor/VendorDashboard.jsx'
import AddEditProductPage from './pages/vendor/AddEditProductPage.jsx'
import VendorProductListPage from './pages/vendor/VendorProductListPage.jsx'
import VendorOrdersPage from './pages/vendor/VendorOrdersPage.jsx'
import VendorOrderDetailPage from './pages/vendor/VendorOrderDetailPage.jsx'
import VendorWalletPage from './pages/vendor/VendorWalletPage.jsx'
import ArticlesReviewsPage from './components/common/ArticlesReviewsPage.jsx'

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductListingPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<ProtectedRoute role="CUSTOMER"><CheckoutPage /></ProtectedRoute>} />
          <Route path="/payment/:orderId" element={<ProtectedRoute role="CUSTOMER"><PaymentStatusPage /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute role="CUSTOMER"><OrderHistoryPage /></ProtectedRoute>} />
          <Route path="/orders/:id" element={<ProtectedRoute role="CUSTOMER"><OrderDetailPage /></ProtectedRoute>} />
          <Route path="/orders/:id/return" element={<ProtectedRoute role="CUSTOMER"><ReturnRequestPage /></ProtectedRoute>} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          <Route path="/vendor/login" element={<VendorLoginPage />} />
          <Route path="/vendor/register" element={<VendorRegisterPage />} />
          <Route path="/vendor/kyc" element={<ProtectedRoute role="VENDOR"><VendorKYCPage /></ProtectedRoute>} />
          <Route path="/vendor" element={<ProtectedRoute role="VENDOR"><VendorDashboard /></ProtectedRoute>} />
          <Route path="/vendor/products" element={<ProtectedRoute role="VENDOR"><VendorProductListPage /></ProtectedRoute>} />
          <Route path="/vendor/products/new" element={<ProtectedRoute role="VENDOR"><AddEditProductPage /></ProtectedRoute>} />
          <Route path="/vendor/products/:id/edit" element={<ProtectedRoute role="VENDOR"><AddEditProductPage /></ProtectedRoute>} />
          <Route path="/vendor/orders" element={<ProtectedRoute role="VENDOR"><VendorOrdersPage /></ProtectedRoute>} />
          <Route path="/vendor/orders/:id" element={<ProtectedRoute role="VENDOR"><VendorOrderDetailPage /></ProtectedRoute>} />
          <Route path="/vendor/wallet" element={<ProtectedRoute role="VENDOR"><VendorWalletPage /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  )
}
