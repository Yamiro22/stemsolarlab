import { Link } from 'react-router-dom'
import { useCart } from '@context/CartContext.jsx'

export default function Cart() {
  const { items, totalItems, totalPrice, addItem, decrementItem, removeItem, clear } = useCart()

  if (totalItems === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center bg-slate-900/50 border border-slate-800 rounded-xl p-8">
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <Link className="inline-flex items-center justify-center mt-4 rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-500" to="/shop">Browse products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-3">Cart</h2>
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 grid gap-4">
        {items.map(({ item, qty }) => (
          <div key={item.id} className="grid grid-cols-[80px_1fr_auto] items-center gap-4">
            <img className="w-20 h-20 object-cover rounded-lg" src={item.image} alt={item.title} />
            <div>
              <strong className="text-slate-100">{item.title}</strong>
              <div className="text-emerald-300 font-bold">${item.price.toFixed(2)}</div>
              <div className="flex items-center gap-2 mt-2">
                <button className="inline-flex items-center rounded-lg bg-slate-800 px-3 py-1.5 text-slate-100 hover:bg-slate-700" onClick={() => decrementItem(item.id)}>-</button>
                <span>{qty}</span>
                <button className="inline-flex items-center rounded-lg bg-brand px-3 py-1.5 text-white hover:bg-brand-500" onClick={() => addItem(item)}>+</button>
                <button className="inline-flex items-center rounded-lg bg-slate-800 px-3 py-1.5 text-slate-100 hover:bg-slate-700" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
            <div className="justify-self-end font-bold">${(qty * item.price).toFixed(2)}</div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-4">
        <button className="inline-flex items-center rounded-lg bg-slate-800 px-4 py-2 text-slate-100 hover:bg-slate-700" onClick={clear}>Clear cart</button>
        <div className="flex items-center gap-4">
          <div><strong>Total:</strong> <span className="text-emerald-300 font-bold">${totalPrice.toFixed(2)}</span></div>
          <button className="inline-flex items-center rounded-lg bg-brand px-4 py-2 text-white font-semibold opacity-70 cursor-not-allowed" disabled title="Checkout flow not implemented yet">Checkout</button>
        </div>
      </div>
    </div>
  )
}
