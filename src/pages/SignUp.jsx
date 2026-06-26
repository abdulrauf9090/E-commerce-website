import { useState } from 'react'
import Ad from '../components/Ad'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import img from '../assets/signup/cart.jpg'
import { FcGoogle } from "react-icons/fc";
import { Link } from 'react-router-dom'
export default function SignUp(){
    const [name, setname] = useState('')
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')

    return(
        <div>
            <Ad />
            <Navbar />
            <div className='hidden pt-20  pb-20 pr-10 justify-between md:flex'>
            
                <img className='w-200 h-150 rounded' src={img} alt="cart" />
                <div className=' flex flex-col pr-70 pt-20'>
                    <h1 className='text-[40px]'>Create an Account</h1>
                    <p>Enter your details below</p>

                    <input className='pt-10 border-b border-gray-500 focus:outline-none' type="text" placeholder='Name' onChange={(e) => setname(e.target.value)} />
                    <input className='pt-10 border-b border-gray-500 focus:outline-none' type="email" placeholder='Email' onChange={(e) => setemail(e.target.value)} />
                    <input className='pt-10 border-b border-gray-500 focus:outline-none' type="password" placeholder='Password' onChange={(e) => setpassword(e.target.value)} />
                    <button className='mt-10 bg-red-600 rounded h-13 align-middle text-white'>Create Account</button>
                    <button className='mt-5 border border-gray-500 rounded h-13 align-middle text-black flex justify-center items-center gap-3'><FcGoogle size={20} />Sign Up with Google</button>
                    <p className='pt-3 pl-11' >Already have an account? <Link className='underline' to='/login'>LogIn</Link> </p>

                </div>
            
            </div>
            <div className='md:hidden flex justify-center items-center'>
                <div className=' flex flex-col pb-20 pt-20'>
                    <h1 className='text-[40px]'>Create an Account</h1>
                    <p>Enter your details below</p>

                    <input className='pt-10 border-b border-gray-500 focus:outline-none' type="text" placeholder='Name' onChange={(e) => setname(e.target.value)} />
                    <input className='pt-10 border-b border-gray-500 focus:outline-none' type="email" placeholder='Email' onChange={(e) => setemail(e.target.value)} />
                    <input className='pt-10 border-b border-gray-500 focus:outline-none' type="password" placeholder='Password' onChange={(e) => setpassword(e.target.value)} />
                    <button className='mt-10 bg-red-600 rounded h-13 align-middle text-white'>Create Account</button>
                    <button className='mt-5 border border-gray-500 rounded h-13 align-middle text-black flex justify-center items-center gap-3'><FcGoogle size={20} />Sign Up with Google</button>
                    <p className='pt-3 pl-11' >Already have an account? <Link className='underline' to='/login'>LogIn</Link> </p>

                </div>
            </div>
            <Footer />
        </div>
    )
}