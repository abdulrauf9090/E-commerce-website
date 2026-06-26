import { FaShippingFast } from "react-icons/fa";
import { RiCustomerServiceLine } from "react-icons/ri";
import { VscWorkspaceTrusted } from "react-icons/vsc";

export default function AboutServices(){
    return(
        <div>
            <div className="hidden md:flex mt-20 mb-20  justify-around items-center">
                <div className="flex flex-col items-center gap-4">
                     <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><FaShippingFast className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                     <p className="font-bold text-[20px]">Free And Fast Delivery</p>
                     <p>Free delivery for all orders over $140</p>
                </div>
                <div className="flex flex-col items-center gap-4">
                     <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><RiCustomerServiceLine className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                     <p className="font-bold text-[20px]">Customer Support</p>
                     <p>Friendly 24/7 customer support</p>
                </div>
                <div className="flex flex-col items-center gap-4">
                     <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><VscWorkspaceTrusted className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                     <p className="font-bold text-[20px]">Money Back Guarantee</p>
                     <p>We return money within 30 days</p>
                </div>
            </div>
            <div className="md:hidden mt-20 mb-20 flex flex-col gap-10 justify-around items-center">
                <div className="flex flex-col items-center gap-4">
                     <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><FaShippingFast className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                     <p className="font-bold text-[20px]">Free And Fast Delivery</p>
                     <p>Free delivery for all orders over $140</p>
                </div>
                <div className="flex flex-col items-center gap-4">
                     <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><RiCustomerServiceLine className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                     <p className="font-bold text-[20px]">Customer Support</p>
                     <p>Friendly 24/7 customer support</p>
                </div>
                <div className="flex flex-col items-center gap-4">
                     <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><VscWorkspaceTrusted className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                     <p className="font-bold text-[20px]">Money Back Guarantee</p>
                     <p>We return money within 30 days</p>
                </div>
            </div>
        </div>
    )
}