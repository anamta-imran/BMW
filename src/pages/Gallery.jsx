const cars = [
  {
    id: 1,
    image: "/BMW1.jpg",
    title: "BMW M4 Competition",
  },
  {
    id: 2,
    image: "/BMW2.jpg",
    title: "BMW M3",
  },
  {
    id: 3,
    image: "/BMW3.jpg",
    title: "BMW X5",
  },
  {
    id: 4,
    image: "/BMW4.jpg",
    title: "BMW X7",
  },
  {
    id: 5,
    image: "/BMW5.jpg",
    title: "BMW i4",
  },
  {
    id: 6,
    image: "/BMW6.jpg",
    title: "BMW i7",
  },
  {
    id: 7,
    image: "/BMW7.jpg",
    title: "BMW Z4",
  },
  {
    id: 8,
    image: "/BMW8.jpg",
    title: "BMW M8",
  },
  {
    id: 9,
    image: "/BMW9.jpg",
    title: "BMW XM",
  },
];

const Gallery = () => {
  return (
    <section className="bg-black min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-white">
            BMW <span className="text-blue-500">Gallery</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Explore our collection of premium BMW vehicles.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {cars.map((car) => (
            <div
              key={car.id}
              className="group overflow-hidden rounded-2xl border border-gray-800 bg-gray-900"
            >
              <div className="overflow-hidden">
                <img
                  src={car.image}
                  alt={car.title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h2 className="text-white text-2xl font-semibold">
                  {car.title}
                </h2>

                <button className="mt-4 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white transition">
                  View Image
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Gallery;