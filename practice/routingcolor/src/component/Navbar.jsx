import React from 'react';
import { NavLink, Outlet } from 'react-router';

const Navbar = () => {
  return (
    <div>
      <div className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white">
        <h1 className="text-2xl font-bold">Amigo</h1>

        <nav className="flex items-center gap-6 text-blue-500 transition-colors duration-300">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 underline underline-offset-8 decoration-2'
                : 'hover:text-gray-300 transition-colors'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 underline underline-offset-8 decoration-2'
                : 'hover:text-gray-300 transition-colors'
            }
          >
            About
          </NavLink>
        </nav>
      </div>
      <Outlet />
    </div>
  );
};

export default Navbar;
