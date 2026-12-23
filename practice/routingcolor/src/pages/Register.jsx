import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { NavLink, useNavigate } from 'react-router';

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  const passwordValue = watch('password');

  const onSubmit = async (data) => {
    // Strip confirmPassword before sending to your backend
    const { confirmPassword, ...payload } = data;
    await new Promise((res) => setTimeout(res, 600));
    console.log('Register payload:', payload);
    navigate('/auth/login');
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#F7F3EC] text-[#1E1B18] flex items-center justify-center px-6 py-16 selection:bg-yellow-600 selection:text-white">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border border-black/10 shadow-[0_20px_50px_-20px_rgba(30,27,24,0.14)] bg-white">
        {/* Left Brand Panel */}
        <div className="md:col-span-5 bg-[#1E1B18] text-[#F5EFE6] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full bg-[#6B7E6C]/30" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-yellow-500" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-yellow-500 font-semibold">
                Join Amigo
              </span>
            </div>
            <h1 className="text-4xl font-serif font-medium leading-tight">
              Start curating your <span className="italic font-normal text-yellow-500">palette</span>.
            </h1>
          </div>

          <div className="relative z-10 mt-10 pt-6 border-t border-white/10">
            <p className="text-xs text-[#A89F92] leading-relaxed">
              Save sample combinations, request tailored room consultations, and track your paint
              orders in one calm space.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-12">
          <h2 className="text-3xl font-serif font-medium text-[#1E1B18] mb-2">Create account</h2>
          <p className="text-sm text-[#6A6055] mb-8">
            Already have an account?{' '}
            <NavLink
              to="/auth/login"
              className="text-yellow-700 font-medium underline underline-offset-4 hover:text-yellow-800"
            >
              Sign in
            </NavLink>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="reg-name"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
              >
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                placeholder="Riya Sharma"
                {...register('name', {
                  required: 'Full name is required',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters',
                  },
                })}
                className={`w-full px-0 py-3 bg-transparent border-b outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors ${
                  errors.name
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-black/20 focus:border-yellow-700'
                }`}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-600">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="reg-email"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
              >
                Email Address
              </label>
              <input
                id="reg-email"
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

            {/* Password & Confirm */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Min. 6 chars"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'At least 6 characters',
                      },
                    })}
                    className={`w-full pr-12 px-0 py-3 bg-transparent border-b outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors ${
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

              <div>
                <label
                  htmlFor="reg-confirm"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
                >
                  Confirm Password
                </label>
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Repeat password"
                  {...register('confirmPassword', {
                    required: 'Please confirm password',
                    validate: (value) => value === passwordValue || 'Passwords do not match',
                  })}
                  className={`w-full px-0 py-3 bg-transparent border-b outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors ${
                    errors.confirmPassword
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-black/20 focus:border-yellow-700'
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.confirmPassword.message}</p>
                )}
              </div>
            </div>

            {/* Terms */}
            <div className="pt-1">
              <label className="flex items-start gap-2.5 text-xs text-[#4A433B] cursor-pointer select-none">
                <input
                  type="checkbox"
                  {...register('terms', {
                    required: 'You must accept the terms to continue',
                  })}
                  className="accent-yellow-700 w-3.5 h-3.5 mt-0.5 cursor-pointer"
                />
                <span>I agree to the Terms of Service and Privacy Policy.</span>
              </label>
              {errors.terms && (
                <p className="mt-1.5 text-xs text-red-600">{errors.terms.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#1E1B18] text-[#F5EFE6] text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;