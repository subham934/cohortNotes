import React, { useContext } from 'react'
import { UserDataContext } from '../context/UserContext.jsx'

const Navbar = () => {
    const data = useContext(UserDataContext)
  return (
    <div>
        Navbar-{data}
    </div>
  )
}

export default Navbar