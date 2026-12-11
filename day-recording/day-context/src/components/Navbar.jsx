import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
  return (
    <div className="flex items-center gap-10 justify-center text-sm font-bold mb-10">
      <NavLink className={(e) => e.isActive ? 'text-red-500': ""} to="/">
        Home
      </NavLink>{' '}
      <NavLink className={(e) => e.isActive ? 'text-red-500': ""} to="/about">
        About
      </NavLink>
      <NavLink className={(e) => e.isActive ? 'text-red-500': ""} to="/recipes">
        Recipes
      </NavLink>
      <NavLink
        className={(e) =>
          `px-4 py-2 rounded-md font-semibold transition ${
            e.isActive
              ? 'bg-red-500 text-white shadow-sm'
              : 'bg-gray-800 text-white border border-gray-700 hover:bg-gray-700'
          }`
        }
        to="/create-recipes"
      >
        Create Recipes
      </NavLink>
    </div>
  );
};

export default Navbar;
