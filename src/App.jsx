import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from '@components/Navbar.jsx'
import Footer from '@components/Footer.jsx'
import Home from '@pages/Home.jsx'
import Shop from '@pages/Shop.jsx'
import About from '@pages/About.jsx'
import Contact from '@pages/Contact.jsx'
import ProductDetails from '@pages/ProductDetails.jsx'
import Cart from '@pages/Cart.jsx'
import { CartProvider } from '@context/CartContext.jsx'

export default function App() {
  return (
    <CartProvider>
      <div className="app-container min-h-screen flex flex-col">
        <Navbar />
        <main className="content max-w-6xl mx-auto w-full px-4 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
