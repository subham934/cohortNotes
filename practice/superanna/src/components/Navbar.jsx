import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <div className="text-xl font-bold">My App</div>
      <div className="flex space-x-4">
        <NavLink
          style={({ isActive }) => ({
            color: isActive ? 'red' : 'white',
            textDecoration: isActive ? 'underline' : 'none',
          })}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          style={({ isActive }) => ({
            color: isActive ? 'red' : 'white',
            textDecoration: isActive ? 'underline' : 'none',
          })}
        >
          About
        </NavLink>
        <NavLink
          to="/courses"
          style={({ isActive }) => ({
            color: isActive ? 'red' : 'white',
            textDecoration: isActive ? 'underline' : 'none',
          })}
        >
          Courses
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
