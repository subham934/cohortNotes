import { NavLink, Outlet, useOutlet } from 'react-router';

const Auth = () => {
  const outlet = useOutlet();
  if (outlet) return <Outlet />;

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#F7F3EC] text-[#1E1B18] flex items-center justify-center px-6">
      <div className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-serif font-medium tracking-tight">
          Amigo
        </h1>

        <div className="flex items-center gap-4">
          <NavLink
            to="/auth/login"
            className="px-7 py-3 bg-[#1E1B18] text-[#F5EFE6] text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 transition-colors"
          >
            Login
          </NavLink>
          <NavLink
            to="/auth/register"
            className="px-7 py-3 border border-[#1E1B18] text-[#1E1B18] text-sm font-medium tracking-wide rounded-full hover:bg-[#1E1B18] hover:text-[#F5EFE6] transition-colors"
          >
            Register
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Auth;
