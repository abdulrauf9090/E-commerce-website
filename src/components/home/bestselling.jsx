import img from "../../assets/best-selling/1.png";
import img2 from "../../assets/best-selling/2.png";
import img3 from "../../assets/best-selling/3.png";
import img4 from "../../assets/best-selling/4.png";
import { CiHeart } from "react-icons/ci";
import { FiEye } from "react-icons/fi";

const products = [
    {
        image: img2,
        title: "Gucci duffle bag",
        price: 960,
        oldPrice: 1160,
        rating: 65,
        discount: "-40%",
    },
    {
        image: img3,
        title: "RGP Liquidy CPU Cooler",
        price: 160,
        oldPrice: 170,
        rating: 65,
        discount: "-40%",
    },
    {
        image: img4,
        title: "Small Bookshelf",
        price: 375,
        oldPrice: 400,
        rating: 99,
        discount: "-40%",
    },
    {
        image: img,
        title: "The North Coat",
        price: 260,
        oldPrice: 360,
        rating: 65,
        discount: "-40%",
    },
];

export default function BestSelling() {
    return (
        <div className="mb-20">
            <div className="pl-45 flex items-center gap-4">
                <div className="bg-red-400 w-8 h-15 rounded-md"></div>
            <p className="text-red-500 font-semibold text-[20px]">This Month</p>
            </div>
            <div className=" flex  justify-between items-center pr-45 pl-45 pt-5">
                <p className="font-bold text-[40px]">Best Selling Products</p>
                 <div className="flex justify-center items-center pt-4">
                <button className="bg-red-500 h-15 rounded text-white w-40">View All</button>
            </div>
            </div>
            <div className="flex flex-wrap justify-center gap-8 p-6">
                {products.map((product, index) => (
                    <div key={index} className="w-72">
                        <div className="relative bg-[#F5F5F5] rounded-lg p-5 h-80 group overflow-hidden">
                            {/* Discount */}
                            <span className="absolute top-4 left-4 bg-red-500 text-white text-sm px-3 py-1 rounded">
                                {product.discount}
                            </span>

                            {/* Icons */}
                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                                <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                                    <CiHeart size={20} />
                                </button>

                                <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                                    <FiEye size={20} />
                                </button>
                            </div>

                            {/* Product Image */}
                            <div className="flex justify-center items-center h-full">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-44 object-contain transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>

                            {/* Add To Cart */}
                            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                Add To Cart
                            </button>
                        </div>

                        {/* Product Details */}
                        <div className="mt-4">
                            <h3 className="font-semibold text-lg">{product.title}</h3>

                            <div className="flex items-center gap-3 mt-2">
                                <span className="text-red-500 font-semibold">
                                    ${product.price}
                                </span>
                                <span className="text-gray-400 line-through">
                                    ${product.oldPrice}
                                </span>
                            </div>

                            <div className="flex items-center gap-1 mt-2">
                                <span className="text-yellow-400">★★★★★</span>
                                <span className="text-gray-500 text-sm">
                                    ({product.rating})
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
           
        </div>
    );
}