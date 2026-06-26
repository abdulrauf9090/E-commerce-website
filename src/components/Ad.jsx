import { Link } from "react-router-dom";

export default function Ad() {
    return (
        <div className="hidden  bg-black w-full h-10 lg:flex justify-center items-center" >
            <p className="text-white font-bold ">Summer Sale For All Swin Suits And Free Express Delivery - OFF 50%! </p>
            <Link className="text-white font-bold underline pl-3" to="/shop"> Shop Now </Link>
        </div>
    )
}