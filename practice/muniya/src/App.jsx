// import React from 'react';
// import AnyContact from './pages/AnyContact';
// import Navbar from './components/Navbar';
// import { Route, Routes } from 'react-router';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact1 from './pages/Contact1';
// import Contact from './pages/Contact';
// import Courses from './pages/Courses';
// import Products from './pages/Products';
// import Footer from './components/Footer';
// import Men from './pages/Men';
// import Women from './pages/Women';
// import RandomAbout from './pages/RandomAbout';
// import ContactDetail from './pages/ContactDetail';
// import AllCourses from './pages/AllCourses';
// import Kodr from './pages/Kodr';
// import Kodex from './pages/Kodex';

// const App = () => {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />
//       <div className="flex-1">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           {/* Dynamic Route */}
//           <Route path="/about/:random" element={<RandomAbout />} />
//           <Route path="/contact" element={<Contact />} />
//           {/* Nested Routes */}
//           <Route path="/contact/contact1" element={<Contact1 />} />
//           {/* Dynamic Route */}
//           <Route path="/contact/:id" element={<AnyContact />} />
//           {/* Nested Dynamic Route */}
//           <Route path="/contact/:id/detail" element={<ContactDetail />} />
//           <Route path="/courses" element={<Courses />}>
//             <Route path="" element={<AllCourses />} />
//             <Route path="kodr" element={<Kodr />} />
//             <Route path="kodex" element={<Kodex />} />
//           </Route>
//           <Route path="/products" element={<Products />} />
//           {/* Nested Routes */}
//           <Route path="/products/men" element={<Men />} />
//           <Route path="/products/women" element={<Women />} />
//         </Routes>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default App;

import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Contact from './pages/Contact';
import Contact1 from './pages/Contact1';
import AnyContact from './pages/AnyContact';
import ContactDetail from './pages/ContactDetail';
import Courses from './pages/Courses';
import AllCourses from './pages/AllCourses';
import Kodr from './pages/Kodr';
import Kodex from './pages/Kodex';
import Layout from './components/Layout';
import Home from './pages/Home';
import RandomAbout from './pages/RandomAbout';
import About from './pages/About';
import Products from './pages/Products';
import Men from './pages/Men';
import Women from './pages/Women';

const App = () => {
  const allRoutes = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: 'about',
          element: <About />,
        },
        {
          path: 'about/:random',
          element: <RandomAbout />,
        },
        {
          path: 'courses',
          element: <Courses />,
          children: [
            // since we are using nested routes, we will need to use Outlet in the parent component (Courses) to render the child routes
            {
              index: true,
              element: <AllCourses />,
            },
            {
              path: 'kodr',
              element: <Kodr />,
            },
            {
              path: 'kodex',
              element: <Kodex />,
            },
          ],
        },
        {
          path: 'contact',
          element: <Contact />,
        },
        {
          path: 'contact/contact1',
          element: <Contact1 />,
        },
        {
          path: 'contact/:id',
          element: <AnyContact />,
        },
        {
          path: 'contact/:id/detail',
          element: <ContactDetail />,
        },
        {
          path: 'products',
          element: <Products />,
          children: [
            {
              path: 'men',
              element: <Men />,
            },
            {
              path: 'women',
              element: <Women />,
            },
          ],
        },
        {
          path: '*',
          element: <h1>404 Not Found</h1>,
        },
      ],
    },
  ]);

  return <RouterProvider router={allRoutes} />;
};

export default App;
