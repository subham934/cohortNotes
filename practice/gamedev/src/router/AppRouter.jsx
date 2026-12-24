import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import Games from '../pages/Games';
import Favorite from '../pages/Favorite';
import MainLayout from '../layout/MainLayout';

export const AppRouter = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'games',
                element: <Games />
            },
            {
                path: 'favorite',
                element: <Favorite />
            }
        ]
    }
]);
