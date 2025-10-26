export default function Footer() {
  return (
    <footer className="text-slate-400 border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <small>© {new Date().getFullYear()} StemSolarLab. All rights reserved.</small>
      </div>
    </footer>
  )
}
