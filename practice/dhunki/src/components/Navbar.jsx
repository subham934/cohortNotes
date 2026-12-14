import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between font-medium bg-zinc-700 px-7 py-2 text-white'>
        <p>Dhunki</p>    
        <div className='flex items-center gap-3'>
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/products"}>Products</Link>
        <Link to={"/courses"}>Courses</Link>
        </div>
    </div>
  )
}

export default Navbar