import { useNavigate, useParams } from "react-router-dom";
import cars from "../data/car";

const ModelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const car = cars.find((i) => i.id === Number(id));

  if (!car) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-white">
        Car Not Found
      </div>
    );
  }

  return (
    <section className="bg-black min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 mt-20 border border-gray-700 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          ← Back
        </button>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div>
            <img
              src={car.image}
              alt={car.name}
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          {/* Details */}
          <div>

            <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
              {car.category}
            </span>

            <h1 className="text-5xl font-bold text-white mt-6">
              {car.name}
            </h1>

            <h2 className="text-3xl text-blue-500 font-bold mt-4">
              {car.price}
            </h2>

            <p className="text-gray-400 leading-8 mt-8">
              {car.description}
            </p>

            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="bg-gray-900 p-5 rounded-xl border border-gray-800">
                <h3 className="text-blue-500 text-sm">Engine</h3>
                <p className="text-white mt-2">Twin Turbo</p>
              </div>

              <div className="bg-gray-900 p-5 rounded-xl border border-gray-800">
                <h3 className="text-blue-500 text-sm">Transmission</h3>
                <p className="text-white mt-2">Automatic</p>
              </div>

              <div className="bg-gray-900 p-5 rounded-xl border border-gray-800">
                <h3 className="text-blue-500 text-sm">Fuel</h3>
                <p className="text-white mt-2">Petrol</p>
              </div>

              <div className="bg-gray-900 p-5 rounded-xl border border-gray-800">
                <h3 className="text-blue-500 text-sm">Drive</h3>
                <p className="text-white mt-2">AWD</p>
              </div>

            </div>

            <button className="mt-10 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-white font-semibold transition">
              Book Test Drive
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ModelDetail;