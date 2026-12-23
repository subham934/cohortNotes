import React from 'react';
import { useNavigate } from 'react-router';

const Error = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#F7F3EC] text-[#1E1B18] flex items-center justify-center px-6 py-20 selection:bg-yellow-600 selection:text-white">
      <div className="max-w-xl w-full text-center space-y-6">
        {/* Decorative Swatch Card */}
        <div className="mx-auto w-24 h-28 bg-white p-2 rounded-2xl border border-black/10 shadow-sm -rotate-3">
          <div className="w-full h-16 rounded-xl bg-[#E6DCCB] flex items-center justify-center">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#6A6055]">
              HG-404
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#7A7065] mt-2">
            Unpainted
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-yellow-700" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-yellow-800">
              Page Not Found
            </span>
            <span className="h-px w-8 bg-yellow-700" />
          </div>

          <h1 className="text-5xl sm:text-6xl font-serif font-medium tracking-tight text-[#1E1B18]">
            This wall is <span className="italic font-normal text-yellow-700">blank</span>.
          </h1>

          <p className="text-sm sm:text-base text-[#5C5349] max-w-md mx-auto leading-relaxed">
            The page you are looking for has either been moved, renamed, or hasn’t received its
            first coat yet.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => navigate('/')}
            className="px-7 py-3.5 bg-[#1E1B18] text-[#F5EFE6] text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 transition-colors cursor-pointer"
          >
            Back to Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="px-7 py-3.5 border border-[#1E1B18] text-[#1E1B18] text-sm font-medium tracking-wide rounded-full hover:bg-[#1E1B18] hover:text-white transition-colors cursor-pointer"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Error;