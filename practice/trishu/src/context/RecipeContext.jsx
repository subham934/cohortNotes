import React, { createContext } from 'react'

export const RecipeDataContext = createContext()

const RecipeContext = (props) => {
    const [data, setData] = React.useState([])
  return (
    <RecipeDataContext.Provider value={{ data, setData }}>
      {props.children}
    </RecipeDataContext.Provider>
  )
}

export default RecipeContext