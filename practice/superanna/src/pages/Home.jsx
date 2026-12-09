import React from 'react'
import { useNavigate } from 'react-router'

const Home = () => {
  const navigate = useNavigate()
  return (
    <div>Home

      <button className='mx-4 px-4 py-2 bg-blue-500 text-white rounded-3xl' onClick={() => navigate('/about')}>About Us</button>
    </div>
  )
}

export default Home