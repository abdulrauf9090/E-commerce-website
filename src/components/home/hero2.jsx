import img from '../../assets/JBL-Hero.png'

export default function Hero2(){
    return(
        <div className=" bg-black flex items-center my-10 mx-30 justify-around">
            <div className='flex flex-col gap-10'>
                <p className='text-[#00FF66] font-semibold text-[20px]'>Categories</p>
                <p className='text-white font-bold text-[40px]' >Enhance Your <br /> Music Experience</p>
                <button className='text-white bg-[#00FF66] h-15 w-50 rounded'>Buy Now!</button>
            </div>
            <img src={img} alt='jbl hero' className='w-130'/>
        </div>
    )
}