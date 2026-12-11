import React, { useContext } from 'react'
import { ThemeContextData } from '../context/ThemeContext'

const Navbar = () => {
  const [theme, setTheme, data] = useContext(ThemeContextData)
  return (
    <div className="flex bg-amber-400 px-5 py-3 text-2xl justify-between items-center text-purple-700 font-bold">
        <h1>Navbar - {data}</h1>
        <p>Theme: {theme}</p>
        <button className='bg-indigo-600 text-white px-4 py-2 rounded-lg transition duration-300 ease-in-out hover:bg-indigo-700 hover:scale-105' onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          Toggle Theme
        </button>
    </div>
  )
}

export default Navbar