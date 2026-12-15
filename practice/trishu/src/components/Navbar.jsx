import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-bold transition-colors transition duration-300 ${
      isActive
        ? ' text-gray-900 bg-red-500 text-white'
        : 'text-gray-300 hover:text-white hover:bg-gray-600'
    }`

  return (
    <div className="flex justify-between items-center bg-gray-700 p-4 text-white">
        <h1 className="text-2xl font-bold">Trishu</h1>
        <ul className="flex justify-between items-center gap-2 text-white">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/recipes" className={linkClass}>Recipes</NavLink>
            <NavLink to="/create-recipe" className={linkClass}>Create</NavLink>
        </ul>
    </div>
  )
}

export default Navbar