import React from 'react';
import Navbar from './components/Navbar';
import MainRoutes from './routes/MainRoutes';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
      <div className="min-h-screen bg-zinc-800 text-white w-full flex flex-col justify-between">
        <Navbar />
        <div className="flex-1">
          <MainRoutes />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default App;
