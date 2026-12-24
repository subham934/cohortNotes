import { Star } from 'lucide-react';
import React from 'react';

const Card = () => {
  return (
    <div
      className="group w-80 overflow-hidden rounded-xl border border-zinc-800
                    bg-[#111111] text-white transition-all duration-300
                    hover:border-violet-500/60 hover:shadow-lg hover:shadow-violet-500/10 mt-12"
    >
      {/* Game Image */}
      <div className="h-44 w-full overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-500
                     group-hover:scale-105"
          src="https://plus.unsplash.com/premium_photo-1733259750830-4cc0bd8d3979?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE%3D"
          alt="Cyberpunk 2077"
        />
      </div>

      {/* Game Details */}
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-tight">
            Cyberpunk 2077
          </h2>

          <div className="flex items-center gap-1 rounded-md bg-yellow-400/10 px-2 py-1">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-yellow-400">4.8</span>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Experience Night City as a mercenary outlaw in this open-world RPG.
        </p>

        <button
          className="mt-4 w-full cursor-pointer rounded-lg bg-violet-600
                           py-2 text-sm font-semibold text-white transition-colors
                           duration-300 hover:bg-violet-500"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default Card;
