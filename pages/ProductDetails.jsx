import { useParams, Link } from 'react-router-dom'
import products from '@data/products.json'
import { useCart } from '@context/CartContext.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const { addItem } = useCart()
  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <div className="container">
        <div className="panel">
          <h2>Product not found</h2>
          <Link className="btn secondary" to="/shop">Back to Shop</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-4 bg-slate-900/50 border border-slate-800 rounded-xl p-4">
        <img className="w-full h-96 object-cover rounded-xl" src={product.image} alt={product.title} />
        <div>
          <h2 className="mt-0 text-2xl font-bold">{product.title}</h2>
          <div className="text-2xl text-emerald-300 font-bold">${product.price.toFixed(2)}</div>
          <p className="text-slate-400 mt-2">
            Premium quality {product.title.toLowerCase()} built for performance and reliability.
          </p>
          <div className="flex gap-2 mt-4">
            <button className="inline-flex items-center rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-500" onClick={() => addItem(product)}>Add to cart</button>
            <Link className="inline-flex items-center rounded-lg bg-slate-800 px-4 py-2 font-semibold text-slate-100 hover:bg-slate-700" to="/shop">Continue shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
