import React from 'react'
import { Link, Outlet } from 'react-router'

const Service = () => {
  return (
    <div  className='text-3xl absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-14'>
      <Link to="/service/mobile" className='hover:text-blue-400 transition-colors'>
        Mobile
      </Link>
      <Link to="/service/laptop" className='hover:text-blue-400 transition-colors'>
        Laptop
      </Link>
      <Outlet />
    </div>
  )
}

export default Service