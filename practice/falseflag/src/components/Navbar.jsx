import React from 'react';

const Navbar = ({ brand, children }) => {
  return (
    <div className="h-12 w-full bg-emerald-600 flex items-center justify-between px-10">
      <h1>This is Navbar</h1>
      {children}
      <h1 className="text-lg font-bold">{brand}</h1>
    </div>
  );
};

export default Navbar;
