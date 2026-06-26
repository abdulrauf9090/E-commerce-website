import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ToU = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      <Ad />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">Terms of use</p>
          <h1 className="mt-2 text-3xl font-semibold">Using our platform responsibly</h1>
          <p className="mt-4 text-gray-600">By visiting our store and purchasing products, you agree to follow these terms and use our services in a lawful and respectful manner.</p>

          <div className="mt-8 space-y-6">
            <section>
              <h2 className="text-xl font-semibold">Account usage</h2>
              <p className="mt-2 text-gray-600">You are responsible for keeping your login credentials confidential and for all actions taken through your account.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold">Purchases and payments</h2>
              <p className="mt-2 text-gray-600">All pricing and availability are subject to change, and we reserve the right to refuse or cancel orders when necessary.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold">Intellectual property</h2>
              <p className="mt-2 text-gray-600">All content on this site, including product imagery and text, is protected by copyright and may not be reused without permission.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ToU