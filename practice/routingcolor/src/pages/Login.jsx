import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { NavLink, useNavigate } from 'react-router';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });

  const onSubmit = async (data) => {
    // Replace with your real API call
    await new Promise((res) => setTimeout(res, 600));
    console.log('Login payload:', data);
    navigate('/');
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#F7F3EC] text-[#1E1B18] flex items-center justify-center px-6 py-16 selection:bg-yellow-600 selection:text-white">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border border-black/10 shadow-[0_20px_50px_-20px_rgba(30,27,24,0.14)] bg-white">
        {/* Left Brand Panel */}
        <div className="md:col-span-5 bg-[#1E1B18] text-[#F5EFE6] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="pointer-events-none absolute -bottom-16 -right-16 w-52 h-52 rounded-full bg-[#C4831D]/25" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-yellow-500" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-yellow-500 font-semibold">
                Amigo Account
              </span>
            </div>
            <h1 className="text-4xl font-serif font-medium leading-tight">
              Welcome <span className="italic font-normal text-yellow-500">back</span> to the studio.
            </h1>
          </div>

          <div className="relative z-10 mt-10 pt-6 border-t border-white/10">
            <div className="flex gap-2 mb-3">
              <span className="w-6 h-6 rounded-full bg-[#C4831D]" />
              <span className="w-6 h-6 rounded-full bg-[#6B7E6C]" />
              <span className="w-6 h-6 rounded-full bg-[#A84E3A]" />
              <span className="w-6 h-6 rounded-full bg-[#E6DCCB]" />
            </div>
            <p className="text-xs text-[#A89F92] leading-relaxed">
              Sign in to view saved swatches, past orders, and room palettes.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-12">
          <h2 className="text-3xl font-serif font-medium text-[#1E1B18] mb-2">Sign in</h2>
          <p className="text-sm text-[#6A6055] mb-8">
            New to Amigo?{' '}
            <NavLink
              to="/auth/register"
              className="text-yellow-700 font-medium underline underline-offset-4 hover:text-yellow-800"
            >
              Create an account
            </NavLink>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Enter a valid email address',
                  },
                })}
                className={`w-full px-0 py-3 bg-transparent border-b outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors ${
                  errors.email
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-black/20 focus:border-yellow-700'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                  className={`w-full pr-14 px-0 py-3 bg-transparent border-b outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors ${
                    errors.password
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-black/20 focus:border-yellow-700'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-wider text-[#6A6055] hover:text-[#1E1B18] cursor-pointer"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-600">{errors.password.message}</p>
              )}
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-[#4A433B] cursor-pointer select-none">
                <input
                  type="checkbox"
                  {...register('remember')}
                  className="accent-yellow-700 w-3.5 h-3.5 cursor-pointer"
                />
                Remember me
              </label>
              <span className="text-xs text-[#7A7065]">Forgot password?</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#1E1B18] text-[#F5EFE6] text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;