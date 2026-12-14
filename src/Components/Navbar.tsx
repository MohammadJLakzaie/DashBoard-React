import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Buttons from "./buttons.tsx";
import { signOut } from "../Utils/auth";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-start gap-2.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
    isActive
      ? "text-white bg-white/15 font-medium"
      : "text-indigo-200 hover:text-white hover:bg-white/10"
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleExit = () => {
    signOut();
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-indigo-600 shadow-lg w-full">
      {/* Top bar */}
      <div className="flex items-center justify-between h-14 px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-white/20 flex items-center justify-center">
            <span className="text-white text-xs font-bold">T</span>
          </div>
          <span className="text-white font-semibold text-sm">Trello</span>
        </div>

        {/* Right side icons + hamburger */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="جستجو"
            className="p-2 rounded text-indigo-200 hover:text-white hover:bg-white/10"
          >
            🔍
          </button>
          <button
            type="button"
            aria-label="اشتراک‌گذاری"
            className="p-2 rounded text-indigo-200 hover:text-white hover:bg-white/10"
          >
            📤
          </button>
          <Buttons
            name="خروج"
            width="shrink-0"
            onClick={handleExit}
            aria-label="خروج از حساب"
            color="mb-2 border-red-200 bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          />

          {/* Hamburger button - visible only on mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            className="sm:hidden p-2 rounded text-indigo-200 hover:text-white hover:bg-white/10"
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="sm:hidden border-t flex flex-col justify-center border-indigo-500 bg-indigo-600">
          <ul className="flex flex-col px-4 py-2 gap-1">
            <li>
              <NavLink to="home" className={linkClass} onClick={closeMenu}>
                خانه
              </NavLink>
            </li>
            <li>
              <NavLink to="/app/profile" className={linkClass} onClick={closeMenu}>
                پروفایل
              </NavLink>
            </li>
            <li>
              <NavLink to="/app/about" className={linkClass} onClick={closeMenu}>
                درباره ما
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
