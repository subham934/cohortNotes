import React, { useEffect } from 'react'
import {api} from '../config/api'
import Buttons from '../components/Buttons'
import Card from '../components/Card'
    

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
    <div className="w-full min-h-screen text-white px-6 py-12 lg:px-10">
      <div className="mx-auto">
        <h1 className="text-4xl font-black tracking-tight lg:text-5xl mb-2">Explore the Metavarse</h1>
        <p className="text-xl font-light w-[50%] leading-none">Discover your next obsession from our meticulously curated database of the world's most legendary titles.</p>
      </div>
      <Buttons/>

      <Card/>
    </div>
  )
}

export default Home