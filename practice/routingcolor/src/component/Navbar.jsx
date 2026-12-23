import React from 'react';
import { NavLink, Outlet } from 'react-router';
import Footer from './Footer';

const linkClass = ({ isActive }) =>
  isActive
    ? 'text-yellow-500 underline underline-offset-8 decoration-2 font-medium'
    : 'text-[#C8C0B4] hover:text-white transition-colors duration-200';

const Navbar = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-[#1E1B18]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
          <NavLink to="/" className="text-3xl font-serif font-medium tracking-tight text-[#F5EFE6]">
            Amigo
          </NavLink>

          <nav className="flex items-center gap-6 md:gap-8 text-sm tracking-wide">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
            <NavLink to="/service" className={linkClass}>
              Service
            </NavLink>
            <NavLink to="/course" className={linkClass}>
              Course
            </NavLink>
            <NavLink to="/auth" className={linkClass}>
              Auth
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="relative flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Navbar;