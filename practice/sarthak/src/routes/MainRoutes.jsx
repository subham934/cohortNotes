import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from '../components/Layout'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Products from '../pages/Products'

const MainRoutes = () => {
  
    const allRoutes = createBrowserRouter([
        {
            path: '/',
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Home />
                },
                {
                    path: '/about',
                    element: <About />
                },
                {
                    path: '/contact',
                    element: <Contact />
                },
                {
                    path: '/products',
                    element: <Products />
                }
            ]
        }
    ])

    return (
    <div>
        <RouterProvider router={allRoutes} />
    </div>
  )
}

export default MainRoutes;