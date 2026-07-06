import car from "../data/car";
import { Link } from "react-router-dom";

const Card = ( props ) => {
    const { car } = props;
  return (
    <>
    <Link to={`/model/${car.id}`}>
    <div className="bg-gray-900 mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-blue-600 hover:scale-105 transition-all duration-300">

      <img
        src={car.image}
        alt={car.name}
        className="w-full h-100 object-cover"
      />

      <div className="p-5">

        <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
          {car.category}
        </span>

        <h2 className="text-2xl font-bold text-white mt-4">
          {car.name}
        </h2>

        <p className="text-gray-400 mt-3 text-sm">
          {car.description}
        </p>

        <div className="flex justify-between items-center mt-6">

          <h3 className="text-blue-500 text-xl font-bold">
            {car.price}
          </h3>

          <button className="bg-white text-black px-5 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition">
            View Details
          </button>

        </div>

      </div>

    </div>
    </Link>
    </>
  );
};

export default Card;