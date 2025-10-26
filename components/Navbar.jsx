import { NavLink, Link } from 'react-router-dom'
import { useCart } from '@context/CartContext.jsx'

export default function Navbar() {
  const { totalItems } = useCart()
  return (
    <nav className="sticky top-0 z-10 backdrop-blur border-b border-slate-800 bg-slate-900/50 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <span role="img" aria-label="logo">🛒</span>
          StemSolarLab Store
        </Link>
        <div className="flex items-center gap-4">
          <NavLink to="/" end className={({isActive})=>`hover:underline ${isActive ? 'underline' : ''}`}>Home</NavLink>
          <NavLink to="/shop" className={({isActive})=>`hover:underline ${isActive ? 'underline' : ''}`}>Shop</NavLink>
          <NavLink to="/about" className={({isActive})=>`hover:underline ${isActive ? 'underline' : ''}`}>About</NavLink>
          <NavLink to="/contact" className={({isActive})=>`hover:underline ${isActive ? 'underline' : ''}`}>Contact</NavLink>
          <Link to="/cart" className="inline-flex items-center rounded-lg bg-brand px-3 py-2 font-semibold text-white hover:bg-brand-500">
            Cart ({totalItems})
          </Link>
        </div>
      </div>
    </nav>
  )
}
