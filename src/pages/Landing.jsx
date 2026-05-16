import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold tracking-wide text-white">
          MS Book Store
        </h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/signin")}
            className="px-5 py-2 rounded-xl border border-gray-700 hover:bg-gray-900 transition"
          >
            Sign In
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2 rounded-xl bg-white text-black font-semibold hover:bg-gray-300 transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center text-center px-6 py-28">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight max-w-4xl">
          Book Management System
        </h2>

        <p className="mt-6 text-gray-400 text-lg max-w-2xl">
          Organize, track, and manage your entire book collection with a classic
          platform.
        </p>

        <div className="mt-10 flex gap-5">
          <button
            onClick={() => navigate("/signup")}
            className="px-8 py-3 rounded-2xl bg-white text-black font-semibold hover:bg-gray-300 transition"
          >
            Get Started
          </button>

          <button className="px-8 py-3 rounded-2xl border border-gray-700 hover:bg-gray-900 transition">
            Learn More
          </button>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-6 text-center text-gray-500">
        2026 MS Book Store. All rights reserved.
      </footer>
    </div>
  );
};

export default Landing;
