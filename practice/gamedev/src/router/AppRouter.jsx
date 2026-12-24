import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import Games from '../pages/Games';
import Favorite from '../pages/Favorite';
import MainLayout from '../layout/MainLayout';
import { gamesLoader } from '../service/gamesLoader';

export const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    HydrateFallback: () => <div>Loading...</div>,
    children: [
      {
        index: true,
        element: <Home />,
        loader: gamesLoader,
      },
      {
        path: 'games',
        element: <Games />,
      },
      {
        path: 'favorite',
        element: <Favorite />,
      },
    ],
  },
]);
