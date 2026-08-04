import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import userAPI from "../api/userApi";


const Login = () => {
    const [errors, setErrors] = useState({});
    const [email, setEmail] = useState("");
    const [password, setPassword] =useState("");
    const navigate = useNavigate();

const validationError = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "email is required";
    }
    if (!password.trim()) {
      newErrors.password = "password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validationError()) return;

  const login = {
    email,
    password,
  };

  const response = await userAPI.post("/login", login);

console.log("Response:", response.data);

localStorage.setItem("token", response.data.token);

console.log("Saved Token:", localStorage.getItem("token"));


navigate("/");
  };



  return (
    <section className="min-h-screen mt-22 bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-8">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img
            src="/bmw.jpg"
            alt="BMW"
            className="w-20 h-20 rounded-full object-cover border-2 border-blue-600"
          />

          <h1 className="text-3xl font-bold text-white mt-4">
            Welcome Back
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Sign in to your BMW account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-gray-300 mb-2">
              Email
            </label>

            <input
             value={email}
  onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />

            {errors.email && (
  <p className="text-red-500 text-sm mt-1">
    {errors.email}
  </p>
)}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input
             value={password}
  onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />
            {errors.password && (
  <p className="text-red-500 text-sm mt-1">
    {errors.password}
  </p>
            )}
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-gray-400">
              <input type="checkbox" />
              Remember me
            </label>

            
          </div>

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-lg font-semibold"
          >
            Log In
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-500 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </section>
  );
};

export default Login;