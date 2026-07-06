
const Hero = () => {
  return (
    <section className="bg-black text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-blue-500 uppercase tracking-[6px] font-semibold">
            BMW Collection 2026
          </p>

          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mt-4">
            Sheer
            <br />
            Driving
            <span className="text-blue-500"> Pleasure</span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-8 max-w-lg">
            Experience the perfect combination of luxury, innovation,
            and unmatched performance. Discover BMW's latest collection
            designed for those who never settle for ordinary.
          </p>

          <div className="flex gap-4 mt-10">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
              Explore Cars
            </button>

            <button className="border border-gray-600 hover:border-blue-500 hover:text-blue-500 px-6 py-3 rounded-lg font-semibold transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="/about.png"
            alt="BMW Car"
            className="w-full mt-30"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;