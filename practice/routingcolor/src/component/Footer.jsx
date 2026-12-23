import React from 'react';
import { NavLink } from 'react-router';

const linkClasses = ({ isActive }) =>
  isActive
    ? 'w-fit text-yellow-500 underline underline-offset-8 decoration-2'
    : 'w-fit hover:text-white transition-colors';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1E1B18] text-[#F5EFE6] border-t border-white/10">
      <div className="h-1 w-full grid grid-cols-5">
        <div className="bg-[#C4831D]" />
        <div className="bg-[#6B7E6C]" />
        <div className="bg-[#A84E3A]" />
        <div className="bg-[#2F3D4C]" />
        <div className="bg-[#E6DCCB]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col items-center justify-between gap-6 md:flex-row">
        <h2 className="text-3xl font-serif font-medium tracking-tight text-white">
          Amigo
        </h2>

        <p className="text-sm text-[#8C8377]">
          &copy; {year} Amigo. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;