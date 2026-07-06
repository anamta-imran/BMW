const Contact = () => {
  return (
    <section className="bg-black min-h-screen text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold">
            Contact <span className="text-blue-500">BMW</span>
          </h1>

          <p className="text-gray-400 mt-4">
            We'd love to hear from you. Get in touch with us today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">

            <h2 className="text-3xl font-semibold mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">

              <div>
                <h3 className="text-blue-500 font-semibold">📍 Address</h3>
                <p className="text-gray-400 mt-2">
                  BMW Showroom, Main Boulevard, Lahore, Pakistan
                </p>
              </div>

              <div>
                <h3 className="text-blue-500 font-semibold">📞 Phone</h3>
                <p className="text-gray-400 mt-2">
                  +92 300 1234567
                </p>
              </div>

              <div>
                <h3 className="text-blue-500 font-semibold">✉ Email</h3>
                <p className="text-gray-400 mt-2">
                  info@bmwshowroom.com
                </p>
              </div>

              <div>
                <h3 className="text-blue-500 font-semibold">🕒 Working Hours</h3>
                <p className="text-gray-400 mt-2">
                  Monday - Saturday
                  <br />
                  9:00 AM - 7:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">

            <h2 className="text-3xl font-semibold mb-8">
              Send a Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              ></textarea>

              <button
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;