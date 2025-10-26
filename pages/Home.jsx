import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <section className="text-center bg-slate-900/50 border border-slate-800 rounded-xl p-8">
        <h1 className="m-0 text-3xl font-bold">Welcome to StemSolarLab Store</h1>
        <p className="text-slate-400 mt-2">Quality products with a clean, fast UI.</p>
        <Link className="inline-flex items-center justify-center mt-4 rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-500" to="/shop">Browse Products</Link>
      </section>
    </div>
  )
}
