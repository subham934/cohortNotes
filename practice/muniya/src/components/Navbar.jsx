import React from 'react';
import { NavLink } from 'react-router';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/90 px-8 py-4 text-white shadow-xl backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400 text-xl font-black text-black">
            M
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-[0.2em]">McGREGOR</h1>
            <p className="text-[9px] tracking-[0.35em] text-gray-500">
              EST. 2026
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-300
                ${
                  isActive
                    ? 'bg-amber-400/10 text-amber-400'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
