import React, { useContext } from 'react'
import { UserDataContext } from '../context/UserContext';

const Footer = () => {
  const user = useContext(UserDataContext);
  return (
    <div className='absolute flex items-center justify-between bottom-0 w-screen h-10 text-white p-5 bg-amber-900'>
        <h1>This is Footer</h1>
        <p>User: {user}</p>
    </div>
  )
}

export default Footer