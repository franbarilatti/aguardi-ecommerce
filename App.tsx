
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import OrderConfirmation from './pages/OrderConfirmation';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import AddProduct from './pages/AddProduct';
import AdminInventory from './pages/AdminInventory';
import AdminUsers from './pages/AdminUsers';
import AdminSettings from './pages/AdminSettings';
import About from './pages/About';

// Context Imports
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';

// Layout component to handle conditional rendering of Header/Footer
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  // Removed isProductPage logic so Navbar/Footer show up
  const isRegisterPage = location.pathname === '/register';
  const isLoginPage = location.pathname === '/login';

  // For register and login pages (and admin), we use their own header/footer logic or hide them
  const hideGlobalLayout = isAdmin || isRegisterPage || isLoginPage;

  return (
    <div className="flex flex-col min-h-screen">
      {!hideGlobalLayout && <Navbar />}
      <main className={isAdmin ? 'h-screen overflow-hidden' : 'flex-1'}>{children}</main>
      {!hideGlobalLayout && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/catalog/:type" element={<Catalog />} />
                <Route path="/product/:type/:id" element={<ProductDetails />} />
                {/* Redirect generic /catalog to daily by default or handle 404 */}
                <Route path="/catalog" element={<Navigate to="/catalog/daily" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/profile" element={<Profile />} />
                
                {/* Admin Routes */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/add-product" element={<AddProduct />} />
                <Route path="/admin/products" element={<AdminInventory />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
              </Routes>
            </Layout>
          </Router>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
};

export default App;
