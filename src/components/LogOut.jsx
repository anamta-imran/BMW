import { useNavigate } from "react-router-dom";

const LogOut = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-8 text-center">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-600 p-4 rounded-full">
            <LogOut className="text-white w-10 h-10" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-white">
          Logout
        </h1>

        {/* Message */}
        <p className="text-gray-400 mt-3">
          Are you sure you want to log out of your BMW account?
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            className="flex-1 bg-zinc-700 hover:bg-zinc-600 text-white py-3 rounded-lg transition"
          >
            Cancel
          </button>

          <button 
            onClick={() => navigate("/login")}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Logout
          </button>
        </div>

      </div>
    </section>
  );
};

export default LogOut;