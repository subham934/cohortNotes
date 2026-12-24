import React, { useEffect } from 'react'
import {api} from '../config/api'
    

const Home = () => {


    const getGames = async () => {
        const response = await api.get()
        console.log(response.data)
        return response.data
    }

    useEffect(() => {
        getGames()
    }, [])

  return (
    <div>Home</div>
  )
}

export default Home