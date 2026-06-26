import { Link } from 'react-router-dom'
import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Shop = () => {
  const filters = ['All', 'Accessories', 'Furniture', 'Audio', 'Lighting']
  const products = [
    { name: 'Aura Headphones', price: 149, tag: 'New' },
    { name: 'Studio Lamp', price: 79, tag: 'Hot' },
    { name: 'Travel Backpack', price: 95, tag: 'Bestseller' },
    { name: 'Cloud Chair', price: 189, tag: 'Limited' },
  ]

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      <Ad />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">Shop</p>
              <h1 className="text-3xl font-semibold">Curated essentials for everyday living</h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button key={filter} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === 'All' ? 'bg-[#DB4444] text-white' : 'border border-gray-300 text-gray-700 hover:border-[#DB4444] hover:text-[#DB4444]'}`}>
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <div key={product.name} className="rounded-3xl border border-gray-200 bg-[#F9F9F9] p-4">
                <div className="mb-4 h-36 rounded-2xl bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200" />
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <span className="rounded-full bg-white px-2 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">{product.tag}</span>
                </div>
                <p className="mt-2 text-[#DB4444]">${product.price}</p>
                <Link to="/cart" className="mt-4 inline-flex rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black">
                  Add to cart
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Shop