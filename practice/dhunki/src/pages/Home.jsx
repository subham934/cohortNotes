import {
  changeThemeToDark,
  changeThemeToLight,
  toggleTheme,
} from '../slice/themeSlice';
import { useDispatch, useSelector } from 'react-redux';
const Home = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.value);
  const num = useSelector((state) => state.counter.value);
  return (
    <div className="w-full min-h-screen flex justify-center bg-gray-800">
      <h1 className="text-3xl font-bold text-white">Theme: {theme}</h1>
      <div className=" m-4 gap-3 flex justify-between items-center">
        <button
          onClick={() => dispatch(changeThemeToDark())}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Dark Theme
        </button>
        <button
          onClick={() => dispatch(changeThemeToLight())}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
        >
          Light Theme
        </button>
        <button
          onClick={() => dispatch(toggleTheme("pinky"))}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Toggle Theme
        </button>
      </div>
      <h2 className="text-2xl font-bold text-white">Counter: {num}</h2>
    </div>
  );
};

export default Home;
