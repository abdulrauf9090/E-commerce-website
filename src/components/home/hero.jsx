import { Link } from 'react-router-dom'
import phone from '../../assets/iphone14-hero.jpg'
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaApple } from "react-icons/fa";

export default function Hero() {
    return (
        <div className='bg-black flex justify-around mr-10 items-center'>
            <div className='flex flex-col justify-around gap-10 items-start pl-10'>
                <div className='flex items-center gap-4'>
                    <FaApple className='text-white' size={60}/>
                    <p className='text-white'> Iphon 14 Series</p>
                </div>
                <p className='text-white font-bold text-[50px] pl-1 '> Up To 10% <br /> OFF Voucher</p>

                <Link className='text-white flex items-center gap-4 pl-1 underline text-[25px]' to='/shop'>Shop Now <IoIosArrowRoundForward size={35} /></Link>
            </div>
            <img src={phone} alt="phone " width={600} />

        </div>
    )
}