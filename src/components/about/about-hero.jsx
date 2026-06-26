import img from '../../assets/about/1.jpg'

export default function AboutHero() {
    return (
        <div className='mt-10'>
            <div className="hidden md:flex ml-30 items-center justify-between">
                <div className='flex flex-col gap-10'>
                    <p className='font-bold text-[40px]'>Out Story</p>
                    <p className='w-150'>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.<br /> <br /> Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer. </p>
                </div>
                <img className='w-200' src={img} alt="Hero-img" />
            </div>
            <div className="md:hidden flex items-center justify-center">
                <div className='flex flex-col gap-10'>
                    <p className='font-bold text-[40px]'>Out Story</p>
                    <p className='w-auto'>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.<br /> <br /> Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer. </p>
                </div>

            </div>
        </div>
    )
}