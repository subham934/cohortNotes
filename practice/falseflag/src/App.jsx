import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sections from './components/Sections';

const App = () => {
  return (
    <div className="min-h-screen flex flex-col text-white">
      <Navbar brand="sheryians">
        <h1>Hello Danish!!!</h1>
        <h2>Pinky</h2>
      </Navbar>
      <Sections brand="falseflag" />
      <Footer />
    </div>
  );
};

export default App;
