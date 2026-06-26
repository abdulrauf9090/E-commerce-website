import Footer from '../components/Footer'
import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Sidebar from '../components/home/sidebar'
import Hero from '../components/home/hero'
import FlashSale from '../components/home/flashsale'
import Categories from '../components/home/categories'
import BestSelling from '../components/home/bestselling'
import Hero2 from '../components/home/hero2'

export default function Home() {
    return (
        <div className="bg-[#FAFAFA] text-gray-900">
            <Ad />
            <Navbar />
            <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
                <section className="flex flex-col gap-6 lg:flex-row">
                    <div className="w-full lg:w-[24%]">
                        <Sidebar />
                    </div>
                    <div className="flex-1">
                        <Hero />
                    </div>
                </section>

                <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DB4444]">Today's</p>
                            <h2 className="text-3xl font-semibold">Flash Sales</h2>
                        </div>
                        <div className="rounded-full bg-[#DB4444] px-4 py-2 text-sm font-semibold text-white">
                            Limited time deals
                        </div>
                    </div>
                    <FlashSale />
                </section>

                <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <Categories />
                </section>

                <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <BestSelling />
                </section>

                <Hero2 />
            </main>
            <Footer />
        </div>
    )
}