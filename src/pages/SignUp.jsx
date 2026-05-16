import { useState } from "react";
import { registerUser } from "../api/userService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const payload = { email, password };
      await registerUser(payload);

      toast.success("Registration successful! Please sign in to continue.");
      setEmail("");
      setPassword("");
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/90 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-3xl p-8 sm:p-10"
      >
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Create Account
          </h2>

          <p className="text-gray-500">Sign up to explore and manage books.</p>
        </div>

        <div className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-300"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Password
            </label>

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl font-semibold text-lg hover:bg-gray-900 hover:scale-[1.01] active:scale-[0.99] transition duration-300 shadow-lg"
          >
            Sign Up
          </button>
        </div>

        <p className="text-center text-gray-500 mt-8 text-sm">
          Already have an account?
          <span
            onClick={() => navigate("/signin")}
            className="text-black font-semibold ml-2 cursor-pointer hover:underline"
          >
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
