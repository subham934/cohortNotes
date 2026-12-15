import React from 'react'

const Footer = () => {
  return (
    <footer className="flex justify-between items-center bg-gray-700 p-4 text-white">
      <h2 className="text-lg font-bold">Trishu</h2>
      <p className="text-sm text-gray-300">&copy; {new Date().getFullYear()} Trishu. All rights reserved.</p>
    </footer>
  )
}

export default Footer