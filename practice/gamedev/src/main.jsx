import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { AppRouter } from './router/AppRouter'
import GamesContext from './context/GamesContext'

createRoot(document.getElementById('root')).render(
  
  <GamesContext>
    <RouterProvider router={AppRouter} />
  </GamesContext>

)
