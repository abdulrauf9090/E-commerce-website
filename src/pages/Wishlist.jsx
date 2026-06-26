import { Link } from 'react-router-dom'
import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Wishlist = () => {
  const items = [
    { name: 'Minimal Chair', price: 120, tag: 'New' },
    { name: 'Smart Lamp', price: 85, tag: 'Popular' },
    { name: 'Canvas Backpack', price: 64, tag: 'Best Seller' },
  ]

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      <Ad />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">Wishlist</p>
            <h1 className="text-3xl font-semibold">Saved for later</h1>
          </div>
          <Link to="/shop" className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#DB4444] hover:text-[#DB4444]">
            Browse all products
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div key={item.name} className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-[#DB4444] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">{item.tag}</span>
                <button className="text-sm font-semibold text-gray-500">Remove</button>
              </div>
              <div className="mb-4 h-40 rounded-2xl bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200" />
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="mt-2 text-[#DB4444]">${item.price}</p>
              <button className="mt-5 w-full rounded-full bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-black">
                Move to bag
              </button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Wishlist