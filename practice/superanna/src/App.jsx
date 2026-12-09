// import Navbar from './components/Navbar'
// import Footer from './components/Footer'
// import { Route, Routes } from 'react-router'
// import Home from './pages/Home'
// import About from './pages/About'
// import Courses from './pages/Courses'
// import AllCourses from './pages/AllCourses'
// import Kodr from './pages/Kodr'
// import Kodex from './pages/Kodex'
// const App = () => {
//   return (
//     <div className="flex min-h-screen flex-col">
//       <Navbar/>
//       <main className="flex-1">
//         <Routes>
//           <Route path='/' element={<Home/>}/>
//           <Route path='/about' element={<About/>}/>
//           <Route path='/courses' element={<Courses/>}>
//             <Route path="/courses" element={<AllCourses/>} />
//             <Route path="kodr" element={<Kodr/>} />
//             <Route path="kodex" element={<Kodex/>} />
//           </Route>
//         </Routes>
//       </main>
//       <Footer/>
//     </div>
//   )
// }

// export default App

import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import AllCourses from './pages/AllCourses';
import Kodr from './pages/Kodr';
import Kodex from './pages/Kodex';
import Layout from './components/Layout';

const router = createBrowserRouter([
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
        path: 'courses',
        element: <Courses />,
        children: [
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
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
