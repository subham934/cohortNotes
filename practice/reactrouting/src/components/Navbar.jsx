import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-8 border-b border-yellow-600">
      <NavLink to="/" className="text-3xl font-bold">Hologram</NavLink>
      <nav className="flex justify-center gap-8 p-6 text-xl">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? 'text-yellow-600 underline underline-offset-8 decoration-2'
              : ''
          }
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? 'text-yellow-600 underline underline-offset-8 decoration-2'
              : ''
          }
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? 'text-yellow-600 underline underline-offset-8 decoration-2'
              : ''
          }
          to="/service"
        >
          Service
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? 'text-yellow-600 underline underline-offset-8 decoration-2'
              : ''
          }
          to="/contact"
        >
          Contact
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? 'text-yellow-600 underline underline-offset-8 decoration-2'
              : ''
          }
          to="/course"
        >
          Course
        </NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
