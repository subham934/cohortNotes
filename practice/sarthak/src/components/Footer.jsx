import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full pt-12">
      <div className="mx-auto flex w-full items-center justify-between gap-4 rounded-t-2xl border border-amber-200/15 bg-stone-950/85 px-6 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:flex-row">
        
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-linear-to-br from-amber-400 via-amber-600 to-amber-800 text-base font-bold text-stone-950 shadow-inner">
            B
          </div>
          <span className="bg-linear-to-r from-amber-100 via-amber-200 to-amber-500 bg-clip-text text-lg font-semibold tracking-wider text-transparent">
            BELLUCI
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs tracking-wide text-stone-400">
          &copy; {currentYear} Belluci. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;