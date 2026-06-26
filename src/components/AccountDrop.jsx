import { useState, useRef, useEffect } from "react";
import { CiUser, CiStar, CiLogout  } from "react-icons/ci"
import { BsBag } from "react-icons/bs";
import { IoIosCloseCircleOutline } from "react-icons/io";
import React from 'react'

const AccountDrop = () => {
     const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Icon Button */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-full hover:bg-gray-100 transition focus:bg-red-500 focus:text-white"
      >
        <CiUser size={25}/>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-60 bg-black opacity-50 text-white backdrop-blur-3xl  border rounded-lg shadow-lg z-50">
          <ul className="py-2">
            <li>
              <button className="w-full flex gap-3 items-center  text-left px-4  py-2 cursor-pointer border-b border-b-white">
                <CiUser size={20} />Manage My Account
              </button>
            </li>
            <li>
              <button className="w-full flex gap-3 items-center text-left px-4 py-2 cursor-pointer border-b border-b-white">
               <BsBag size={20}/> My Order
              </button>
            </li>
            <li>
              <button className="w-full flex gap-3 items-center text-left px-4 py-2 cursor-pointer border-b border-b-white">
               <IoIosCloseCircleOutline size={20}/> My Cancellations
              </button>
            </li>
            <li>
              <button className="w-full flex gap-3 items-center text-left px-4 py-2 cursor-pointer border-b border-b-white">
               <CiStar  size={20}/> My Reviews
              </button>
            </li>
            <li>
              <button className="w-full flex gap-3 items-center text-left px-4 py-2 cursor-pointer text-red-700">
               <CiLogout size={20}/> Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default AccountDrop