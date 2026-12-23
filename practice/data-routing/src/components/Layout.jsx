import React from 'react'
import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from '../pages/Footer';

const Layout = () => {
  return (
    <div className='flex min-h-screen flex-col'>
        <Navbar />
        <main className='relative flex-1'>
          <Outlet />
        </main>
        <Footer />
    </div>
  )
}

export default Layout