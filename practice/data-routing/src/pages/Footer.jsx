import React from 'react';
import { NavLink } from 'react-router';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className='bg-gray-900 text-white'>
     

      <div className='border-t border-gray-800 px-6 py-4 text-center text-sm text-gray-500'>
        &copy; {year} Navbar. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
