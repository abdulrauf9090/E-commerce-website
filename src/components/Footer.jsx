import React, { useState } from 'react'
import { PiCopyright } from "react-icons/pi";
import { CiPaperplane } from "react-icons/ci";
import { Link } from 'react-router-dom';
import qrcode from '../assets/footer/qrcode.jpg'
import play from '../assets/footer/playstore.png'
import apple from '../assets/footer/applestore.png'
const Footer = () => {
    const [email, setemail] = useState("")
    return (
        <div className='bg-black w-full text-white'>
            <div className='hidden md:block  pt-20 pr-20 pl-20 pb-5 '>
                <div className='flex justify-around items-center gap-9 text-white '>
                    <div className='flex flex-col gap-2 justify-around items-start'>
                        <h1 className='text-[25px] font-bold'>Exclusive</h1>
                        <p className='text-[20px] font-bold'>Subscribe</p>
                        <p>Get 10% OFF Your First Order</p>
                        <div className='flex justify-around items-center h-10 border p-4 border-white'>
                            <input className='focus:outline-none' type="email" placeholder='Enter your email' onChange={(e) => setemail(e.target.value)} />
                            <CiPaperplane size={20} />
                        </div>

                    </div>
                    <div>
                        <p className='text-[20px] font-bold'>Support</p>
                        <p className='max-w-40'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</p>
                        <p>exclusive@gmail.com</p>
                        <p>+88015-88888-9999</p>
                    </div>
                    <div>
                        <p className='text-[20px] font-bold'>Account</p>
                        <ul>
                            <li><Link to="/account">My Account</Link></li>
                            <li><Link to="/signup">Log In / Register</Link></li>
                            <li><Link to="/cart">Cart</Link></li>
                            <li><Link to="/wishlist">Wishlist</Link></li>
                            <li><Link to="/shop">Shop</Link></li>
                        </ul>
                    </div>
                    <div>
                        <p className='text-[20px] font-bold'>Quick Link</p>
                        <ul>
                            <li><Link to="privacypolicy">Privacy Policy</Link></li>
                            <li><Link to="tou">Terms of Use</Link></li>
                            <li><Link to="faq">FAQ</Link></li>
                            <li><Link to="contact">Contact</Link></li>
                        </ul>
                    </div>

                </div>
                <div className='flex justify-center items-center pt-20 gap-3'>
                    <PiCopyright className='text-gray-500' size={20} />
                    <p className='text-gray-500'>Copyright Rimal 2022. All Rights Reserved</p>
                </div>
            </div>
            <div className='md:hidden flex justify-center '>
                <div className='flex flex-col  justify-around gap-5 p-10 items-start'>
                        <h1 className='text-[25px] font-bold'>Exclusive</h1>
                        <p className='text-[20px] font-bold'>Subscribe</p>
                        <p>Get 10% OFF Your First Order</p>
                        <div className='flex justify-around items-center h-10 border p-4 border-white'>
                            <input className='focus:outline-none' type="email" placeholder='Enter your email' onChange={(e) => setemail(e.target.value)} />
                            <CiPaperplane size={20} />
                        </div>
                        <div className='flex justify-center items-center pt-10 gap-3'>
                    <PiCopyright className='text-gray-500' size={20} />
                    <p className='text-gray-500'>Copyright Rimal 2022. All Rights Reserved</p>
                </div>
                    </div>
            </div>
        </div>
    )
}

export default Footer