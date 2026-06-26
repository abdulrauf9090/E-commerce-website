import { IoCallOutline } from "react-icons/io5";
import { CiMail } from "react-icons/ci";

export default function ContactSidebar() {
    return (
        

            <div>
                <div className='  p-5 w-80  shadow-lg'>
                    <div className='flex items-center gap-4'>
                        <span className='bg-red-500 items-center justify-center flex text-white rounded-full h-10 w-10'><IoCallOutline size={25} /></span>
                        <p className='font-bold text-[26px]'>Call To Us</p>
                    </div>
                    <p className='pt-5'>We are available 24/7, 7 days a week.</p>
                    <p className='pt-3'>Phone: +880161112222</p>
                    <div className='border border-gray-400 my-10'> </div>
                    <div className='flex items-center gap-4'>
                        <span className='bg-red-500 items-center justify-center flex text-white rounded-full h-10 w-10'><CiMail size={25} /></span>
                        <p className='font-bold text-[26px]'>Write To Us</p>
                        
                    </div>
                    <p className='pt-5'>Fill out our form and we will contact you within 24 hours.</p>
                        <p className='pt-3'>Email: customer@exclusive.com</p>
                        <p className='pt-3'>Email: support@exclusive.com</p>
                </div>
            </div>

        
    )
}