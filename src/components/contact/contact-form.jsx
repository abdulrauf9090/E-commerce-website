import { useState } from "react"

export default function ContactForm(){
    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [phone, setphone] = useState("")
    const [massage, setmassage] =useState("")
    return(
        <div>
            <div className=" hidden md:flex   h-106 items-center p-5 w-184  shadow-lg">
            <form >
                <input className="bg-[#F5F5F5] rounded h-12 p-5 focus:outline-none "  type="text" placeholder="Your Name *" required onChange={(e) => setname(e.target.value)} />
                <input className="bg-[#F5F5F5] rounded h-12 p-5 ml-4 focus:outline-none"  type="email" placeholder="Your Email *" required onChange={(e) => setemail(e.target.value)} />
                <input className="bg-[#F5F5F5] rounded h-12 p-5 ml-4 focus:outline-none "  type="phone" placeholder="Your Phone Number *" required onChange={(e) => setphone(e.target.value)} />
                <textarea
                value={massage}
                onChange={(e) => setmassage(e.target.value)}
                placeholder="Enter Your Massage"
                rows={6}
                className="mt-4 bg-[#F5F5F5] focus:outline-none  rounded w-174 p-5"/>
                <div className="flex items-center justify-end "><button className="bg-red-500 cursor-pointer mr-5 mt-2 h-13 w-60  rounded text-white">Send Massage</button></div>
            </form>
        </div>
        <div className="md:hidden  p-5 shadow-lg">
            <form className="flex flex-col">
                <input className="bg-[#F5F5F5] rounded h-12 p-5  focus:outline-none "  type="text" placeholder="Your Name *" required onChange={(e) => setname(e.target.value)} />
                <input className="bg-[#F5F5F5] rounded h-12 p-5 mt-4 focus:outline-none"  type="email" placeholder="Your Email *" required onChange={(e) => setemail(e.target.value)} />
                <input className="bg-[#F5F5F5] rounded h-12 p-5 mt-4 focus:outline-none "  type="phone" placeholder="Your Phone Number *" required onChange={(e) => setphone(e.target.value)} />
                <textarea
                value={massage}
                onChange={(e) => setmassage(e.target.value)}
                placeholder="Enter Your Massage"
                rows={6}
                className="mt-4 bg-[#F5F5F5] focus:outline-none  rounded w--auto p-5"/>
                <div className="flex items-center justify-end "><button className="bg-red-500 cursor-pointer mr-5 mt-2 h-13 w-60  rounded text-white">Send Massage</button></div>
            </form>
        </div>
        </div>
    )
}