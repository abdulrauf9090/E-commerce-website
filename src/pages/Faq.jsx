import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Faq = () => {
  const faqs = [
    {
      question: 'How long does shipping take?',
      answer: 'Most orders arrive within 3 to 5 business days, depending on your region and selected delivery option.',
    },
    {
      question: 'Can I return an item?',
      answer: 'Yes. We offer free returns within 30 days of delivery for unused items in original packaging.',
    },
    {
      question: 'Do you offer gift wrapping?',
      answer: 'We offer gift wrapping for select products during checkout. Look for the gift option on the cart page.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      <Ad />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">FAQ</p>
          <h1 className="mt-2 text-3xl font-semibold">Questions we hear often</h1>
          <p className="mt-4 text-gray-600">Here are quick answers to the most common questions from our customers.</p>

          <div className="mt-8 space-y-4">
            {faqs.map((item) => (
              <details key={item.question} className="rounded-2xl border border-gray-200 bg-[#F9F9F9] p-4">
                <summary className="cursor-pointer text-lg font-semibold">{item.question}</summary>
                <p className="mt-3 text-sm leading-6 text-gray-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Faq