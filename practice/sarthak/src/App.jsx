import React from 'react'
import Layout from './components/Layout'
import MainRoutes from './routes/MainRoutes'

const App = () => {
  return (
    <div className='flex flex-col min-h-screen'>
      <MainRoutes />
    </div>
  )
}

export default App