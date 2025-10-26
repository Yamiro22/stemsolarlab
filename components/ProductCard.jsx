import { Link } from 'react-router-dom'
import { useCart } from '@context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`}>
        <img className="w-full h-48 object-cover bg-slate-900" src={product.image} alt={product.title} />
      </Link>
      <div className="p-3 flex flex-col gap-1">
        <strong className="text-slate-100">
          <Link to={`/product/${product.id}`} className="no-underline hover:underline">
            {product.title}
          </Link>
        </strong>
        <span className="text-emerald-300 font-bold">${product.price.toFixed(2)}</span>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand px-3 py-2 font-semibold text-white hover:bg-brand-500"
          onClick={() => addItem(product)}>
          Add to cart
        </button>
      </div>
    </div>
  )
}
