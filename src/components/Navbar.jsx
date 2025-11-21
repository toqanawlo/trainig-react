import React from "react";
import logo from "../../public/images/logo.png";
function Navbar() {
  return (
    <div className="flex justify-between items-center bg-blue-100 p-3 text-xl shadow">
    <div className="flex  items-center gap-2">
        <img src={logo} alt="logo" className="w-12 h-12 rounded-full"/>
      <h2 className="font-bold text-blue-800">Stripe</h2>
    </div>
      <ul className=" flex gap-4 font-medium text-black">
        <li>
          <a href="./">Home</a>
        </li>
          <li>
          <a href="./">About</a>
        </li>  <li>
          <a href="./">Contact</a>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
