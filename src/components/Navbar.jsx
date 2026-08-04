import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/login");
  window.location.reload();
};
const token = localStorage.getItem("token");

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-4 cursor-pointer group"
        >
          <img
            src="/bmw.jpg"
            alt="BMW"
            className="h-14 w-14 rounded-full object-cover border border-gray-700 group-hover:scale-110 transition duration-300"
          />

          <div>
            <h1 className="text-3xl font-bold tracking-[6px] text-white">
              BMW
            </h1>

            <p className="text-[10px] tracking-[4px] text-gray-400 uppercase">
              Sheer Driving Pleasure
            </p>
          </div>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-10 font-medium">

          <li
            onClick={() => navigate("/")}
            className="cursor-pointer text-gray-300 hover:text-white transition-all duration-300 relative after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-500 hover:after:w-full after:transition-all"
          >
            Home
          </li>

          <li
            onClick={() => navigate("/models")}
            className="cursor-pointer text-gray-300 hover:text-white transition-all duration-300 relative after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-500 hover:after:w-full after:transition-all"
          >
            Models
          </li>

          <li
            onClick={() => navigate("/gallery")}
            className="cursor-pointer text-gray-300 hover:text-white transition-all duration-300 relative after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-500 hover:after:w-full after:transition-all"
          >
            Gallery
          </li>

          <li
            onClick={() => navigate("/about")}
            className="cursor-pointer text-gray-300 hover:text-white transition-all duration-300 relative after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-500 hover:after:w-full after:transition-all"
          >
            About
          </li>

          <li
            onClick={() => navigate("/contact")}
            className="cursor-pointer text-gray-300 hover:text-white transition-all duration-300 relative after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-500 hover:after:w-full after:transition-all"
          >
            Contact
          </li>

        </ul>

        {/* Buttons */}
       <div className="hidden md:flex items-center gap-3">

  {!token ? (
    <>
      <button
        onClick={() => navigate("/login")}
        className="px-5 py-2 rounded-full border border-gray-600 text-white hover:bg-white hover:text-black transition-all duration-300"
      >
        Log In
      </button>

      <button
        onClick={() => navigate("/signup")}
        className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:from-blue-700 hover:to-blue-600 transition-all duration-300"
      >
        Sign Up
      </button>
    </>
  ) : (
   <button
  onClick={handleLogout}
  className="px-6 py-2 rounded-full bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold hover:from-red-700 hover:to-red-600 transition-all duration-300"
>
  Logout
</button>
  )}

</div>

      </div>
    </nav>
  );
};

export default Navbar;