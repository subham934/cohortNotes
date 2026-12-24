import { Star } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router';

const Card = ({ game }) => {
  const navigate = useNavigate();

  return (
    <div
      className="group w-full overflow-hidden rounded-xl border border-zinc-800
                    bg-[#111111] text-white transition-all duration-300
                    hover:border-violet-500/60 hover:shadow-lg hover:shadow-violet-500/10 mt-12 hover:cursor-pointer"
    >
      {/* Game Image */}
      <div className="aspect-video w-full overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-500
                     group-hover:scale-105"
          src={game.background_image}
          alt="Cyberpunk 2077"
        />
      </div>

      {/* Game Details */}
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-tight">{game.name}</h2>

          <div className="flex items-center gap-1 rounded-md bg-yellow-400/10 px-2 py-1">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-yellow-400">
              {game.rating}
            </span>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Experience Night City as a mercenary outlaw in this open-world RPG.
        </p>

        <button
          onClick={() => navigate(`/gamesdetails/${game.id}`)}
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
