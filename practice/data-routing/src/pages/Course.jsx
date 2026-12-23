import React from 'react'
  import { Outlet } from 'react-router';
const Course = () => {
  return (
    <div className='text-8xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Course
    
    <Outlet />
    </div>
  )
}

export default Course