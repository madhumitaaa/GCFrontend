import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="relative bg-cover bg-center shadow-lg"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503264116251-35a269479413?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="font-extrabold text-3xl text-white drop-shadow-md tracking-wide hover:text-blue-200 transition"
        >
          Global<span className="text-blue-300">Connect</span>
        </Link>

        {/* Links */}
        <div className="flex gap-5">
          <Link
            to="/login"
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition font-medium shadow-md"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-white text-blue-600 px-6 py-2 rounded-full hover:bg-gray-100 transition font-medium shadow-md"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}
