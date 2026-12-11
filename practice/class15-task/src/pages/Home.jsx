import React from 'react'
import { useNavigate } from 'react-router'

const Home = () => {
  
    const navigate = useNavigate()
  
    return (
    <div className='home'>
        <h1>This is Home Page</h1>
        <button  onClick={()=>{ navigate("/product")}}>Explore Products</button>
    </div>
  )
}

export default Home