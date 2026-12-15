import { useSelector } from 'react-redux';
const About = () => {

  const num = useSelector((state) => state.counter.value);
  return (
    <div>
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-800">
        <h1 className="text-3xl font-bold text-white">Counter: {num}</h1>
      </div>
    </div>
  );
};

export default About;
