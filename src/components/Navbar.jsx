import { useState } from "react";
import { Link } from "react-router-dom";
import { CiSearch, CiHeart, CiShoppingCart, CiUser, CiMenuBurger } from "react-icons/ci"
import { IoCloseOutline } from "react-icons/io5";
import AccountDrop from "./AccountDrop";

export default function Navbar() {
    const [search, setsearch] = useState("")
    const [nav, setnav] = useState(false)
    const handleNav = () => {
        setnav(!nav)
    }

    return (
        <div className="  flex-col">
            <div className=" hidden md:flex  justify-around w-full items-center pt-10 border-b pb-5">
                <h1 className="text-3xl font-bold">Exclusive</h1>
                <div className="flex font-semibold">
                    <Link className="pl-20" to="/">Home</Link>
                    <Link className="pl-20" to="/contact">Contact</Link>
                    <Link className="pl-20" to="/about">About</Link>
                    <Link className="pl-20" to="/signup">Sign Up</Link>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-70 flex justify-between bg-[#F5F5F5] rounded h-11 items-center p-3 ">
                        <input className="outline-0 w-50" type="text" placeholder="What Are You Looking For?" onChange={(e) => setsearch(e.target.value)} />
                        <CiSearch size={25} />
                    </div>
                    <div className="gap-3 flex cursor-pointer items-center">

                        <CiHeart size={25} />
                        <CiShoppingCart size={25} />
                        <AccountDrop />
                    </div>
                </div>
            </div>
            <div onClick={handleNav} className="border-b border-gray-500 flex md:hidden  justify-between items-center m-10">

                <h1 className="text-3xl font-bold p-4">Exclusive</h1>

                {!nav ? <IoCloseOutline size={20} /> : <CiMenuBurger className="pr-" size={20} />}



                <div className={!nav ? "fixed  left-0 top-0 w-[40%] h-full border-r border-r-gray-900 bg-white font-semibold ease-in-out durai" : 'fixed hidden'}>
                    <h1 className="text-3xl font-bold m-4">Exclusive</h1>
                    <ul className="uppercase p-4 ">
                        <li className="p-4  border-b border-black "><Link to="/">Home</Link></li>
                        <li className="p-4  border-b border-black "><Link to="/contact">Contact</Link></li>
                        <li className="p-4  border-b border-black "><Link to="/about">About</Link></li>
                        <li className="p-4 "><Link to="/signup">Sign Up</Link></li> </ul>
                </div>
            </div>



        </div>
    )
}