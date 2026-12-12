import MainRoutes from './routes/MainRoutes';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <div className="min-h-screen w-full bg-gray-900 font-normal text-gray-100 antialiased">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <MainRoutes />
      </main>
    </div>
  );
};

export default App;
