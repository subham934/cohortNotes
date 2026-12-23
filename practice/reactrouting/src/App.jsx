import { Route, Routes } from 'react-router';
import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Mobile from './pages/Mobile';
import Laptop from './pages/Laptop';
import Course from './pages/Course';
import CourseDetail from './pages/CourseDetail';

const App = () => {
  return (
    <div className="min-h-screen w-full bg-gray-800 text-gray-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />}>
          <Route path="mobile" element={<Mobile />} />
          <Route path="/service/laptop" element={<Laptop />} />
        </Route>
        <Route path="/course" element={<Course />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route
          path="*"
          element={
            <h1 className="text-8xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-red-500">
              404 - Page Not Found
            </h1>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
