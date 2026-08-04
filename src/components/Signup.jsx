import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import userApi from "../api/userApi";

const Signup = () => {
        const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setErrors] = useState({});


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

  const signup = {
    name,
    email,
    password,
  };
  

  setName("");
setEmail("");
setPassword("");
setConfirmPassword("");
setErrors({});

try {
  const response = await userApi.post("/signup", signup);

  console.log("Response:", response.data);

  localStorage.setItem("token", response.data.token);

  console.log("Saved Token:", localStorage.getItem("token"));

  navigate("/");
} catch (error) {
  console.log("Signup Error:", error.response?.data);
}
}
  



  return (
    <section className="min-h-screen p-20 mt-22 bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-8">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img
            src="/bmw.jpg"
            alt="BMW"
            className="w-20 h-20 rounded-full border-2 border-blue-600 object-cover"
          />

          <h1 className="text-3xl font-bold text-white mt-4">
            Create Account
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Join the BMW Community
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-gray-300 mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />
            
            {error.name && (
  <p className="text-red-500 text-sm mt-1">
    {error.name}
  </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />
            
            {error.email && (
  <p className="text-red-500 text-sm mt-1">
    {error.email}
  </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />
            
            {error.password && (
  <p className="text-red-500 text-sm mt-1">
    {error.password}
  </p>
)}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-gray-300 mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />
            
            {error.confirmPassword && (
  <p className="text-red-500 text-sm mt-1">
    {error.confirmPassword}
  </p>
            )}
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg text-white font-semibold transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-500 hover:underline font-semibold"
          >
            Log In
          </Link>
        </p>

      </div>
    </section>
  );
};

export default Signup;