import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

const Card = ({ car, handleDelete, handleEdit }) => {
  return (
    <div className="group bg-zinc-900 mt-10 rounded-3xl overflow-hidden border border-zinc-800 shadow-xl hover:shadow-blue-500/20 hover:border-blue-500 transition-all duration-500">

      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>

      {/* Content */}
      <div className="p-6">

        <div className="flex items-center justify-between mb-3">
          <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {car.category}
          </span>

          <h3 className="text-2xl font-bold text-blue-500">
            ${car.price}
          </h3>
        </div>

        <h2 className="text-3xl font-bold text-white mb-3">
          {car.name}
        </h2>

        <p className="text-gray-400 text-sm leading-7 h-20 overflow-hidden">
          {car.description}
        </p>

        {/* Buttons */}
        <div className="grid grid-cols-3 gap-3 mt-6">

          <Link
            to={`/model/${car._id}`}
            className="flex items-center justify-center gap-2 bg-white text-black py-2 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            <Eye size={18} />
            View
          </Link>

          <button
            onClick={() => handleEdit(car)}
            className="flex items-center justify-center gap-2 bg-yellow-500 text-white py-2 rounded-xl font-semibold hover:bg-yellow-600 transition"
          >
            <Pencil size={18} />
            Edit
          </button>

          <button
            onClick={() => handleDelete(car._id)}
            className="flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-xl font-semibold hover:bg-red-700 transition"
          >
            <Trash2 size={18} />
            Delete
          </button>

        </div>
      </div>
    </div>
  );
};

export default Card;