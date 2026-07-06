

const About = () => {
  return (
    <section className="bg-black text-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold">
            About <span className="text-blue-500">BMW</span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-3xl mx-auto">
            BMW stands for innovation, luxury, and outstanding driving
            performance. Our passion is creating vehicles that combine
            cutting-edge technology with timeless design.
          </p>
        </div>

        {/* About Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div>
            <img
              src="/public/hero.png"
              alt="BMW"
              className="rounded-2xl shadow-lg"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Driven by Excellence
            </h2>

            <p className="text-gray-400 leading-8 mb-6">
              BMW has been delivering premium automobiles for decades,
              combining luxury, performance, and innovation. Every model
              is designed to provide an unforgettable driving experience
              while maintaining the highest standards of comfort and
              technology.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              From powerful M Series sports cars to luxurious SUVs and
              cutting-edge electric vehicles, BMW continues to redefine
              the future of mobility.
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
              Explore Models
            </button>
          </div>

        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 text-center">
            <h3 className="text-4xl font-bold text-blue-500">100+</h3>
            <p className="mt-3 text-gray-400">
              Years of Innovation
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 text-center">
            <h3 className="text-4xl font-bold text-blue-500">150+</h3>
            <p className="mt-3 text-gray-400">
              Countries Worldwide
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 text-center">
            <h3 className="text-4xl font-bold text-blue-500">Millions</h3>
            <p className="mt-3 text-gray-400">
              Happy BMW Drivers
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;