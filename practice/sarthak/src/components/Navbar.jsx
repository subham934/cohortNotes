import React from 'react';
import { NavLink } from 'react-router';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Products', path: '/products' },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-amber-200/15 bg-stone-950/85 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        
        {/* Brand Logo */}
        <NavLink
          to="/"
          className="group flex items-center gap-3 py-3.5 focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-amber-400 via-amber-600 to-amber-800 text-lg font-bold text-stone-950 shadow-inner transition-transform duration-300 group-hover:scale-105">
            B
          </div>
          <span className="bg-linear-to-r from-amber-100 via-amber-200 to-amber-500 bg-clip-text text-xl sm:text-2xl font-semibold tracking-wider text-transparent">
            BELLUCI
          </span>
        </NavLink>

        {/* Navigation Links */}
        <ul className="flex items-center gap-2 sm:gap-6">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative block py-5 px-2 text-xs sm:text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? 'text-amber-300'
                      : 'text-stone-400 hover:text-amber-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    <span
                      className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-linear-to-r from-transparent via-amber-400 to-transparent transition-all duration-300 ${
                        isActive
                          ? 'opacity-100 scale-x-100'
                          : 'opacity-0 scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

      </nav>
    </header>
  );
};

export default Navbar;