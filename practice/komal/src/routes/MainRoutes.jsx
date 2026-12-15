import { createBrowserRouter, Outlet, RouterProvider } from 'react-router';
import Navbar from '../components/Navbar';
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Product from '../pages/Product';
import Courses from '../pages/Courses';
import Layout from '../components/Layout';

const router = createBrowserRouter([
  {
    element : <Layout />,
    children : [
      {
        index : true,
        element : <Home />
      },
      {
        path : '/about',
        element : <About />
      },
      {
        path : '/contact',
        element : <Contact />
      },
      {
        path : '/product',
        element : <Product />
      },
      {
        path : '/courses',
        element : <Courses />
      }
    ]
  }
])

const MainRoutes = () => {
  return <RouterProvider router={router} />;
};

export default MainRoutes;
