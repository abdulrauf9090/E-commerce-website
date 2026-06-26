import { Link } from 'react-router-dom'
import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Account = () => {
  const stats = [
    { label: 'Orders', value: '12' },
    { label: 'Wishlist', value: '7' },
    { label: 'Saved Cards', value: '2' },
  ]

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      <Ad />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">My account</p>
            <h1 className="text-3xl font-semibold">Welcome back, Aisha</h1>
          </div>
          <Link to="/shop" className="inline-flex items-center rounded-full bg-[#DB4444] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#c93b3b]">
            Continue shopping
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Account overview</h2>
                <p className="mt-1 text-sm text-gray-500">Manage your recent activity and preferences.</p>
              </div>
              <div className="rounded-full bg-[#F5F5F5] px-3 py-1 text-sm font-medium text-gray-600">Premium</div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-gray-200 bg-[#F9F9F9] p-4">
                  <p className="text-2xl font-semibold">{item.value}</p>
                  <p className="mt-1 text-sm text-gray-500">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-gray-900 p-6 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-gray-400">Free delivery</p>
              <h3 className="mt-2 text-2xl font-semibold">Enjoy early access to new drops</h3>
              <p className="mt-3 max-w-xl text-sm text-gray-300">Members receive exclusive offers and priority shipping on seasonal arrivals.</p>
            </div>
          </section>

          <div className="space-y-6">
            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">Delivery address</h2>
              <p className="mt-2 text-sm text-gray-500">12 Orchard Street, London, SW1A 1AA</p>
              <button className="mt-4 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[#DB4444] hover:text-[#DB4444]">
                Edit address
              </button>
            </section>

            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">Security</h2>
              <p className="mt-2 text-sm text-gray-500">Your password was updated 3 weeks ago.</p>
              <button className="mt-4 rounded-full bg-[#DB4444] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#c93b3b]">
                Change password
              </button>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Account