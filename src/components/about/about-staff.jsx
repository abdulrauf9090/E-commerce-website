import img1 from '../../assets/about/tom.png'
import img2 from '../../assets/about/emma.png'
import img3 from '../../assets/about/will.png'

export default function AboutStaff(){
    return (
        
            <div className="hidden md:flex mt-30 justify-around items-center">
                <div className='flex flex-col items-center'>
                    <img className='w-80 bg-[#F5F5F5] flex items-center justify-center p-5' src={img1} alt="Tom" />
                    <p className='font-bold text-[30px]'>Tom Cruise</p>
                    <p>Managing Director</p>
                </div>
                <div className='flex flex-col items-center'>
                    <img className='w-95 bg-[#F5F5F5] flex items-center justify-center p-5' src={img2} alt="Emma" />
                    <p className='font-bold text-[30px]'>Emma Wetson</p>
                    <p>Founder & Chairman</p>
                </div>
                <div className='flex flex-col items-center'>
                    <img className='w-70 bg-[#F5F5F5] flex items-center justify-center p-5' src={img3} alt="Will" />
                    <p className='font-bold text-[30px]'>Will Smith</p>
                    <p>Product Designer</p>
                </div>
            </div>
        
    )
}