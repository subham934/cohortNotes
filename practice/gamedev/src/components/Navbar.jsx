import React from 'react';
import { Gamepad, Search, User } from 'lucide-react';
import { NavLink } from 'react-router';

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    `relative px-5 py-2.5 rounded-lg text-sm font-semibold
     transition-all duration-300
     ${
       isActive
         ? 'bg-violet-500/15 text-violet-400'
         : 'text-zinc-400 hover:text-white hover:bg-white/5'
     }`;

  return (
    <nav
      className="sticky top-0 z-50 w-full border-b border-white/10
                    bg-[#0c0c14]/95 backdrop-blur-xl text-white"
    >
      <div
        className="mx-auto flex items-center
                      justify-between px-6 py-4 lg:px-10"
      >
        {/* Logo */}
        <NavLink to="/" className="group flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center
                          rounded-xl bg-linear-to-br from-violet-600
                          to-fuchsia-500 shadow-lg shadow-violet-500/30
                          transition-transform duration-300
                          group-hover:scale-110"
          >
            <Gamepad size={28} strokeWidth={2.2} />
          </div>

          <h1 className="text-2xl font-black tracking-tight">
            Game<span className="text-violet-400">List</span>
          </h1>
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/games" className={linkStyle}>
            Games
          </NavLink>

          <NavLink to="/favorite" className={linkStyle}>
            Favorite
          </NavLink>
        </div>

        {/* Search and Profile */}
        <div className="flex items-center gap-4">
          <div
            className="hidden items-center gap-3 rounded-full
                          border border-zinc-700 bg-zinc-900
                          px-4 py-2.5 transition-all duration-300
                          focus-within:border-violet-500
                          focus-within:shadow-lg
                          focus-within:shadow-violet-500/15 sm:flex"
          >
            <Search size={19} className="text-zinc-400" />

            <input
              type="text"
              placeholder="Search games..."
              className="w-32 bg-transparent text-sm text-white
                         outline-none placeholder:text-zinc-500
                         lg:w-44"
            />
          </div>

          <button
            className="flex h-11 w-11 items-center justify-center
                       rounded-full border border-violet-500/40
                       bg-violet-500/10 text-violet-300
                       transition-all duration-300
                       hover:scale-105 hover:bg-violet-500
                       hover:text-white hover:shadow-lg
                       hover:shadow-violet-500/30"
          >
            <User size={23} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className="flex items-center justify-center gap-2
                      border-t border-white/5 px-4 py-2 md:hidden"
      >
        <NavLink to="/" end className={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/games" className={linkStyle}>
          Games
        </NavLink>
        <NavLink to="/favorite" className={linkStyle}>
          Favorite
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
