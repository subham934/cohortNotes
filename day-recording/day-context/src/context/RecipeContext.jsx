import React, { createContext, useEffect, useState } from 'react';
export const recipecontext = createContext();

const RecipeContext = (props) => {
  const [data, setData] = useState([]);
  //   console.log(data)

  useEffect(() => {
    setData(JSON.parse(localStorage.getItem('recipes')) || []);
  }, []);

  return (
    <recipecontext.Provider value={{ data, setData }}>
      {props.children}
    </recipecontext.Provider>
  );
};

export default RecipeContext;
