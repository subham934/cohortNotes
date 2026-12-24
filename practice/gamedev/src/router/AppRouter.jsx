import {createBrowserRouter} from 'react-router'
import Home from '../pages/Home'
import Games from '../pages/Games'
import Favorite from '../pages/Favorite'


export const AppRouter = createBrowserRouter([
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/games',
        element: <Games />
    },
    {
        path: '/favorite',
        element: <Favorite />
    }
])