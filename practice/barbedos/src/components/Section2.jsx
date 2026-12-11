import React from 'react'
import { useContext } from 'react'
import { ThemeContextData } from '../context/ThemeContext'
const Section2 = () => {
  
  const [theme, setTheme, data] = useContext(ThemeContextData)
  return (
    <div>Section2 
      <p>Data: {theme}</p>
    </div>
  )
}

export default Section2