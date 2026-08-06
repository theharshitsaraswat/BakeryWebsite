import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './Component/Navbar';
import Footer from './Component/Footer';
import SplashScreen from './Component/SplashScreen';
import FloatingWhatsApp from './Component/FloatingWhatsApp';
import Home from './Pages/Home';
import Cakes from './Pages/Cakes';
import ProductCard from './Component/ProductCard';
import About from './Pages/About';
import Contact from './Pages/Contact';
import ScrollToTop from "./Component/ScrollToTop";
import ProductDetails from './Pages/ProductDetails';
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import AdminCakes from './admin/AdminCakes';
import AdminCategories from './admin/AdminCategories';
import MarqueeBar from './Component/MarqueeBar';
import WelcomePopup from './Component/WelcomePopup';
import AdminCustomers from './admin/AdminCustomers';
import AdminDashboardHome from './admin/AdminDashboardHome';
import AdminAbout from './admin/AdminAbout';
import AdminContact from './admin/AdminContact';
// 1. Create a Public Layout specifically for Client Website
const PublicLayout = () => {
  return (
    <>
      <MarqueeBar />
      <WelcomePopup />
      <Navbar />
      <Outlet />
      <FloatingWhatsApp />
      <Footer />
    </>
  );
};

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <Router>
        <ScrollToTop />
        <Routes>

          {/* === PUBLIC ROUTES (These will have Navbar and Footer) === */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/cakes" element={<Cakes />} />
            <Route path="/product/:id" element={<ProductCard />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cakes/:slug" element={<ProductDetails />} />
          </Route>

          {/* === ADMIN ROUTES (Clean UI, No Public Navbar/Footer) === */}
          <Route path="/admin" element={<AdminLogin />} />

          {/* Yahan changes kiye hain: AdminLayout ko parent banaya hai aur 'cakes' ko uska child */}
          <Route path="/admin/dashboard" element={<AdminLayout />}>
            <Route index element={<AdminDashboardHome />} />
            {/* AdminLayout ke andar render hone wale pages yahan aayenge */}
            <Route path="cakes" element={<AdminCakes />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="about" element={<AdminAbout />} />
            <Route path="contact" element={<AdminContact />} />
            <Route path="customers" element={<AdminCustomers />} />


            {/* Future ke liye hum baaki pages bhi yahi add karenge:
             <Route path="categories" element={<AdminCategories />} /> 
             */}
          </Route>

        </Routes>
      </Router>
    </>
  );
}

export default App;