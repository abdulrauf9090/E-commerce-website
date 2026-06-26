import { CiShop, CiBag1,CiMoneyBill } from "react-icons/ci";
import { PiCurrencyDollarSimple } from "react-icons/pi";


export default function AboutStatus() {
    return(
       <div className="mt-30">
         <div className="hidden md:flex justify-around ">
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><CiShop className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">10.5 k</p>
                <p>Sellers Active In Our Site</p>
            </div>
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><PiCurrencyDollarSimple className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">33 k</p>
                <p>Monthly Product Sale</p>
            </div>
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><CiBag1 className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">44.5 k</p>
                <p>Customers Active In Our Site</p>
            </div>
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><CiMoneyBill className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">25 k</p>
                <p>Average Gross Sale On Our Site</p>
            </div>

        </div>
         <div className="md:hidden flex flex-col items-center gap-4 ">
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><CiShop className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">10.5 k</p>
                <p>Sellers Active In Our Site</p>
            </div>
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><PiCurrencyDollarSimple className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">33 k</p>
                <p>Monthly Product Sale</p>
            </div>
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><CiBag1 className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">44.5 k</p>
                <p>Customers Active In Our Site</p>
            </div>
            <div className="w-60 flex flex-col justify-around items-center h-auto py-6 border broder-black">
                <div className="bg-gray-300 flex justify-center items-center rounded-full h-13 w-13"><CiMoneyBill className="text-white bg-black rounded-full h-10 w-10 p-1"  size={30}/></div>
                <p className=" font-bold text-[30px]">25 k</p>
                <p>Average Gross Sale On Our Site</p>
            </div>

        </div>
        
       </div>
    )
}