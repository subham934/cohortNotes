import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router';

const Layout = () => {
  return (
    <div className='flex flex-col min-h-screen bg-zinc-800 items-center justify-center'>
      <Navbar />
      <div className='flex flex-1 flex-col'>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
