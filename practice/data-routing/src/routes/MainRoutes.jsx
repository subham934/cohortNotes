import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';

import Layout from '../components/Layout';
import Home from '../pages/Home';
import About from '../pages/About';
import Course from '../pages/Course';
import Service from '../pages/Service';
import Contact from '../pages/Contact';
import Mobile from '../pages/Mobile';
import Laptop from '../pages/Laptop';
import CourseDetail from '../pages/CourseDetail';

const MainRoutes = () => {
  const dataRouter = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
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
          path: '/course',
          element: <Course />,
          children: [
            {
              path: ':id',
              element: <CourseDetail />,
            },
          ],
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
          path: '/contact',
          element: <Contact />,
        },
      ],
    },
  ]);

  return (
    <div>
      <RouterProvider router={dataRouter} />
    </div>
  );
};

export default MainRoutes;
