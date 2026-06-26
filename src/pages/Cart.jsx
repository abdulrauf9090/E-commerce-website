import { Link } from 'react-router-dom'
import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Cart = () => {
  const items = [
    { name: 'Wireless Headphones', price: 129, quantity: 1, color: 'Black' },
    { name: 'Leather Tote', price: 89, quantity: 2, color: 'Tan' },
  ]

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      <Ad />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">Shopping cart</p>
            <h1 className="text-3xl font-semibold">Your selected items</h1>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-[#DB4444] transition hover:text-[#c93b3b]">
            Continue shopping
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="hidden border-b border-gray-200 px-6 py-4 font-semibold text-gray-600 sm:grid sm:grid-cols-[2fr_1fr_1fr_0.5fr]">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>
            {items.map((item) => (
              <div key={item.name} className="grid gap-3 border-b border-gray-200 px-6 py-5 sm:grid-cols-[2fr_1fr_1fr_0.5fr] sm:items-center">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="mt-1 text-sm text-gray-500">Color: {item.color}</p>
                </div>
                <p className="text-gray-700">${item.price}</p>
                <div className="flex w-fit items-center gap-2 rounded-full border border-gray-300 px-3 py-1">
                  <button className="text-lg">−</button>
                  <span>{item.quantity}</span>
                  <button className="text-lg">+</button>
                </div>
                <p className="font-semibold">${item.price * item.quantity}</p>
              </div>
            ))}
          </section>

          <aside className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Order summary</h2>
            <div className="mt-6 space-y-3 text-sm text-gray-600">
              <div className="flex justify-between"><span>Subtotal</span><span>$347</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
              <div className="flex justify-between"><span>Tax</span><span>$24.29</span></div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 text-lg font-semibold">
              <span>Total</span>
              <span>$371.29</span>
            </div>
            <button className="mt-6 w-full rounded-full bg-[#DB4444] px-4 py-3 font-semibold text-white transition hover:bg-[#c93b3b]">
              Checkout
            </button>
            <p className="mt-4 text-sm text-gray-500">Secure checkout with multiple payment options.</p>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Cart