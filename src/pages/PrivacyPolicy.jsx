import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      <Ad />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">Privacy policy</p>
          <h1 className="mt-2 text-3xl font-semibold">How we protect your information</h1>
          <p className="mt-4 text-gray-600">We collect only the data needed to provide a smooth shopping experience, improve our services, and keep your account secure.</p>

          <div className="mt-8 space-y-6">
            <section>
              <h2 className="text-xl font-semibold">Information we collect</h2>
              <p className="mt-2 text-gray-600">We may collect your name, email, shipping details, device information, and payment preferences when you place an order or create an account.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold">How we use it</h2>
              <p className="mt-2 text-gray-600">Your information helps us process orders, personalize recommendations, and respond to support requests in a timely manner.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold">Your choices</h2>
              <p className="mt-2 text-gray-600">You can update account preferences, unsubscribe from marketing emails, or request a data export at any time through your profile settings.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default PrivacyPolicy