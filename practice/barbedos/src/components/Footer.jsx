import React, { useContext } from 'react';
import { ThemeContextData } from '../context/ThemeContext';

const Footer = () => {
  const [theme, setTheme, data] = useContext(ThemeContextData);
  return (
    <div>
      <h1>Footer - {theme}</h1>
      <button
        className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-2xl transition duration-300 ease-in-out hover:bg-red-200 hover:text-black m-5"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default Footer;
 