import { NavLink } from "react-router-dom";
import { FaHome, FaComments, FaUser, FaBriefcase } from "react-icons/fa";

export default function Sidebar() {
  const menuItems = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "Chat", path: "/chat", icon: <FaComments /> },
    { name: "Profile", path: "/profile/1", icon: <FaUser /> }, // sample user id
    { name: "Jobs", path: "/jobs", icon: <FaBriefcase /> },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-50 to-blue-100 h-screen p-6 border-r border-blue-200 shadow-md hidden md:block">
      {/* Logo / Title */}
      <h2 className="text-2xl font-extrabold text-blue-700 mb-8 tracking-tight">
        GlobalConnect
      </h2>

      {/* Menu */}
      <ul className="space-y-2">
        {menuItems.map((item, i) => (
          <li key={i}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all duration-200
                 ${
                   isActive
                     ? "bg-blue-600 text-white shadow-md"
                     : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
                 }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}
