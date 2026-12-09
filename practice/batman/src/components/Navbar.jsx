import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div>
        <div className="flex justify-between items-center bg-gray-800 text-white p-4 py-2">
            <div className="text-2xl font-bold">Navbar</div>
            <div>
                <Link to="/" className="mx-2 hover:underline">Home</Link>
                <Link to="/about" className="mx-2 hover:underline">About</Link>
                <Link to="/contact" className="mx-2 hover:underline">Contact</Link>
                <Link to="/product" className="mx-2 hover:underline">Product</Link>
                <Link to="/courses" className="mx-2 hover:underline">Courses</Link>
            </div>
        </div>
    </div>
  )
}

export default Navbar