import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', fontFamily: 'sans-serif' }} className="bg-white dark:bg-zinc-950">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-blue-500 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 4h10M3 8h7M3 12h9" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-medium text-zinc-900 dark:text-white">Platzi Store</span>
        </div>
        <Link href="/login" className="text-sm font-medium text-blue-600 border border-blue-200 bg-blue-50 px-4 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
          Sign in
        </Link>
      </nav>

      {/* Hero */}
      <div className="max-w-2xl mx-auto px-8 pt-24 pb-12 text-center">
        <span className="inline-block text-xs font-medium text-blue-600 bg-blue-50 px-4 py-1 rounded-full mb-6 tracking-wide">
          Frontend Coding Test — Platzi API
        </span>
        <h1 className="text-4xl font-semibold leading-tight text-zinc-900 dark:text-white mb-4">
          Discover & manage<br />products with ease
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed mb-10 max-w-md mx-auto">
          Browse thousands of products, filter by name, and add new items — all in one clean, fast interface.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/login" className="flex items-center gap-2 px-6 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors">
            Get started
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <a href="https://fakeapi.platzi.com/en/rest/products/" target="_blank" rel="noopener noreferrer"
            className="px-6 py-2.5 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-medium rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
            View API docs
          </a>
        </div>
      </div>

      {/* Feature cards */}
      <div className="max-w-2xl mx-auto px-8 pb-16 grid grid-cols-3 gap-3">
        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-5 border border-zinc-100 dark:border-zinc-800">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="1" fill="#378ADD"/>
              <rect x="9" y="2" width="5" height="5" rx="1" fill="#378ADD"/>
              <rect x="2" y="9" width="5" height="5" rx="1" fill="#378ADD"/>
              <rect x="9" y="9" width="5" height="5" rx="1" fill="#378ADD"/>
            </svg>
          </div>
          <p className="font-medium text-sm text-zinc-900 dark:text-white mb-1">Product catalog</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">Browse all products with images, prices & categories</p>
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-5 border border-zinc-100 dark:border-zinc-800">
          <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center mb-3">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="4.5" stroke="#0F6E56" strokeWidth="1.5"/>
              <path d="M10.5 10.5L13 13" stroke="#0F6E56" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <p className="font-medium text-sm text-zinc-900 dark:text-white mb-1">Smart search</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">Filter products by name instantly with pagination</p>
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-5 border border-zinc-100 dark:border-zinc-800">
          <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center mb-3">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M3 8h10" stroke="#BA7517" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <p className="font-medium text-sm text-zinc-900 dark:text-white mb-1">Add products</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">Create new products with form validation</p>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-zinc-100 dark:border-zinc-800 py-5 text-center">
        <p className="text-xs text-zinc-400">Demo credentials: john@mail.com / changeme</p>
      </div>
    </div>
  )
}