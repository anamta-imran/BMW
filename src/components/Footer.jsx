

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white tracking-widest">
              BMW
            </h2>

            <p className="mt-4 text-sm leading-7">
              Experience luxury, innovation and performance with the
              latest BMW collection.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-500">Home</a></li>
              <li><a href="#" className="hover:text-blue-500">Models</a></li>
              <li><a href="#" className="hover:text-blue-500">Gallery</a></li>
              <li><a href="#" className="hover:text-blue-500">Contact</a></li>
            </ul>
          </div>

          {/* Models */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-5">
              Popular Models
            </h3>

            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-500">BMW M4</a></li>
              <li><a href="#" className="hover:text-blue-500">BMW M3</a></li>
              <li><a href="#" className="hover:text-blue-500">BMW X5</a></li>
              <li><a href="#" className="hover:text-blue-500">BMW i7</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-5">
              Contact
            </h3>

            <p>Email: info@bmwgarage.com</p>
            <p className="mt-2">Phone: +92 300 1234567</p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <i className="fa-brands fa-x-twitter"></i>
              </a>
            </div>

          </div>
        </div>

        <hr className="border-gray-800 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© 2026 BMW Showcase. All Rights Reserved.</p>

          <p className="mt-4 md:mt-0">
            Designed with ❤️ using React & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;