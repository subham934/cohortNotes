import { Link, NavLink } from 'react-router';

const linkClass = ({ isActive }) =>
  `rounded-full px-3.5 py-1.5 text-sm font-medium transition duration-300 ease-in-out ${
    isActive
      ? 'bg-red-800 text-white'
      : 'text-zinc-400 hover:text-white hover:bg-red-300'
  }`;

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-white"
        >
          SergioGor<span className="text-indigo-400">.</span>
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
          <NavLink to="/product" className={linkClass}>
            Product
          </NavLink>
          <NavLink to="/courses" className={linkClass}>
            Courses
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
