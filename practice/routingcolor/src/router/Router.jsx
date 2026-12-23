import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import About from '../pages/About';
import Navbar from '../component/Navbar';
import Contact from '../pages/Contact';
import Service from '../pages/Service';
import Course from '../pages/Course';
import Mobile from '../pages/Mobile';
import Laptop from '../pages/Laptop';
import Error from '../pages/Error';
import Auth from '../pages/Auth';
import Login from '../pages/Login';
import Register from '../pages/Register';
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
      {
        path: '/service',
        element: <Service />,
        children: [
          {
            path: 'mobile',
            element: <Mobile />,
          },
          {
            path: 'laptop',
            element: <Laptop />,
          },
        ],
      },
      {
        path: '/course',
        element: <Course />,
      },
      {
        path: '/contact',
        element: <Contact />,
      },
      {
        path: '/auth',
        element: <Auth />,
        children: [
          {
            path: 'login',
            element: <Login />,
          },
          {
            path: 'register',
            element: <Register />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Error />,
  },
]);
