import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import About from '../pages/About';
import Navbar from '../component/Navbar';
export const Router = createBrowserRouter([
  {
    path: '/',
    element: <Navbar />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/about',
        element: <About />,
      },
    ],
  },
]);
