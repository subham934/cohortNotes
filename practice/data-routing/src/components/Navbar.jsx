import React from 'react'
import { NavLink } from 'react-router';

const Navbar = () => {
      return (
    <div>
        <div className='flex items-center justify-between px-6 py-4 bg-gray-900 text-white'>
            <h1 className='text-2xl font-bold'>Navbar</h1>

            <nav className='flex items-center gap-6 text-blue-500 transition-colors duration-300'>
                <NavLink to='/' className='hover:text-gray-300 transition-colors'>Home</NavLink>
                <NavLink to='/about' className='hover:text-gray-300 transition-colors'>About</NavLink>
                <NavLink to='/course' className='hover:text-gray-300 transition-colors'>Course</NavLink>
                <NavLink to='/service' className='hover:text-gray-300 transition-colors'>Service</NavLink>
                <NavLink to='/contact' className='hover:text-gray-300 transition-colors'>Contact</NavLink>
            </nav>  
        </div>
    </div>
  )
}

export default Navbar