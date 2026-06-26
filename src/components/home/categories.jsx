import { HiArrowSmallRight, HiArrowSmallLeft } from "react-icons/hi2";
import { CiMobile1, CiMonitor, CiCamera, CiHeadphones } from "react-icons/ci";
import { BsSmartwatch } from "react-icons/bs";
import { GiConsoleController } from "react-icons/gi";

export default function Categories() {
    return (
        <div className="border-b mb-20 border-black pb-10">
            <div className="pl-45 flex items-center gap-4">
                <div className="bg-red-400 w-8 h-15 rounded-md"></div>
                <p className="text-red-500 font-semibold text-[20px]">Categories</p>
            </div>
            <div className=" flex  justify-between items-center pr-45 pl-45 pt-5">
                <p className="font-bold text-[40px]">Browse By Category</p>
                <div className="flex items-center gap-3">
                    <HiArrowSmallLeft className="bg-[#f5f5f5] rounded-full h-10 w-10 p-1 cursor-pointer" size={30} />
                    <HiArrowSmallRight className="bg-[#f5f5f5] rounded-full h-10 w-10 p-1 cursor-pointer" size={30} />
                </div>
            </div>
            <div className="pt-9 flex justify-around items-center">
                <div className="p-4 flex flex-col items-center justify-around border border-black-1 h-50 w-50 ">
                    <CiMobile1 size={80} />
                    <p className="text-[30px]">Phones</p>
                </div>
                <div className="p-4 flex flex-col items-center justify-around border border-black-1 h-50 w-50 ">
                    <CiMonitor size={80} />
                    <p className="text-[30px]">Computer</p>
                </div>
                <div className="p-4 flex flex-col items-center justify-around border border-black-1 h-50 w-50 ">
                    <BsSmartwatch size={80} />
                    <p className="text-[30px]">SmartWatch</p>
                </div>
                <div className="p-4 flex flex-col items-center justify-around border border-black-1 h-50 w-50 ">
                    <CiCamera size={80} />
                    <p className="text-[30px]">Camera</p>
                </div>
                <div className="p-4 flex flex-col items-center justify-around border border-black-1 h-50 w-50 ">
                    <CiHeadphones size={80} />
                    <p className="text-[30px]">Headphones</p>
                </div>
                <div className="p-4 flex flex-col items-center justify-around border border-black-1 h-50 w-50 ">
                    <GiConsoleController size={80} />
                    <p className="text-[30px]">Gaming</p>
                </div>
            </div>
            
        </div>
    )
}