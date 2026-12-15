import { Link } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, increaseByAmount } from '../slice/counterSlice.js';


const Navbar = () => {
  const num = useSelector((state) => state.counter.value);
  const theme = useSelector((state) => state.theme.value);
  const dispatch = useDispatch();
  return (
    <div className="flex items-center justify-between font-medium bg-zinc-700 px-7 py-2 text-white">
      <p>Dhunki</p>
      <div className="flex items-center gap-3">
        <p>Counter: {num}</p>
        <button onClick={()=>dispatch(increment())}>Increment</button>
        <button onClick={()=>dispatch(decrement())}>Decrement</button>
        <button onClick={()=>dispatch(increaseByAmount(5))}>Increase by 5</button>
      </div>
    <div className="flex items-center gap-3">
        <Link to={'/'}>Home</Link>
        <Link to={'/about'}>About</Link>
        <Link to={'/contact'}>Contact</Link>
        <Link to={'/products'}>Products</Link>
        <Link to={'/courses'}>Courses</Link>
        <p>Theme: {theme}</p>
      </div>

    </div>
  );
};

export default Navbar;
