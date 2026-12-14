import { NavLink, Link } from 'react-router';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/fav', label: 'Favorites' },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-800/80 bg-gray-950/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500 text-sm font-black text-white shadow-sm">
            R
          </span>
          <span>RecipeBox</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-6">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gray-800 text-red-400'
                    : 'text-gray-300 hover:bg-gray-800/60 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <NavLink
          to="/create-recipes"
          className={({ isActive }) =>
            `rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm ${
              isActive
                ? 'bg-red-500 text-white shadow-md shadow-red-500/20'
                : 'border border-gray-700 bg-gray-800 text-white hover:border-red-500/60 hover:bg-red-500'
            }`
          }
        >
          Create Recipe
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
