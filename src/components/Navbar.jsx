import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate()
  return (
    <>
      <nav className="bg-black fixed w-full top-0 left-0 z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img src="/bmw.jpg" alt="BMW Logo" className="h-30 w-30" />
            <span className="text-2xl font-bold tracking-widest text-white">
              BMW
            </span>
          </a>

          {/* Menu */}
          <ul className="hidden md:flex items-center gap-8 text-white font-medium">
            <li  onClick={() => navigate("/")}>
              Home
              
            </li>

            <li  onClick={() => navigate("/models")}>
             Models
            </li>

            <li  onClick={() => navigate("/gallery")}>
              Gallery
            </li>

            <li  onClick={() => navigate("/about")}>
              About
            </li>

            <li  onClick={() => navigate("/contact")}>
              Contact
            </li>
          </ul>

          {/* Button */}
          <button className="hidden md:block bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition duration-300">
            Explore Cars
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
