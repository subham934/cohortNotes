import React, { useContext } from 'react'
import { UserDataContext } from './context/UserContext.jsx'
import Navbar from './component/Navbar.jsx'

const App = () => {
  const data = useContext(UserDataContext)
  return (
    <div>
      <Navbar/>
      <h1>
        Hello I'm {data}
      </h1>

    </div>
  )
}

export default App
