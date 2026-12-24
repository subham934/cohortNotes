import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import {
  Star,
  Heart,
  FileText,
  Monitor,
  Gamepad2,
  CalendarDays,
  Info,
  ExternalLink,
} from 'lucide-react';

const panelClass =
  'rounded-2xl bg-[#101624] border border-slate-800 p-5 sm:p-6';

const GamesDetails = () => {
  const loaderData = useLoaderData();
  const game = loaderData?.data || loaderData || {};

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites')) || [];
    } catch {
      return [];
    }
  });

  const isFavorite = favorites.some((item) => item.id === game.id);

  const handleFavorite = () => {
    const updated = isFavorite
      ? favorites.filter((item) => item.id !== game.id)
      : [
          ...favorites,
          {
            id: game.id,
            name: game.name,
            background_image: game.background_image,
          },
        ];

    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const releaseDate = game.released
    ? new Date(`${game.released}T00:00:00`).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Not announced';

  const developer = game.developers?.[0]?.name || 'Unknown';

  const platforms =
    game.platforms
      ?.map((p) => p.platform?.name || p.name)
      .filter(Boolean)
      .join(', ') || 'Not available';

  const genres = game.genres?.map((g) => g.name).join(', ') || 'Not available';

  const tags = game.tags?.slice(0, 8) || [];
  const gallery = game.short_screenshots?.slice(0, 4) || [];

  const ratingBars = [...(game.ratings || [])].sort((a, b) => b.id - a.id);

  const sysReq = game.platforms?.find((p) => p.platform?.slug === 'pc')
    ?.requirements?.recommended;

  return (
    <main className="min-h-screen bg-[#07090e] text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        {/* Hero Banner */}
        <section className="relative h-95 overflow-hidden rounded-2xl border border-slate-800 sm:h-110">
          {game.background_image && (
            <img
              src={game.background_image}
              alt={game.name}
              className="h-full w-full object-cover"
            />
          )}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-[#07090e] via-[#07090e]/50 to-black/10" />

          {/* Hero Content */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-5 p-5 sm:p-8 lg:flex-row lg:items-end">
            <div className="space-y-3">
              {/* Rating Badge */}
              {game.rating != null && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/15 px-3 py-1.5">
                  <Star size={16} className="fill-blue-500 text-blue-500" />
                  <span className="text-sm font-semibold text-blue-400">
                    {Number(game.rating).toFixed(1)}
                  </span>
                </div>
              )}

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                {game.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <span>{developer}</span>

                <span className="text-blue-500">•</span>

                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {releaseDate}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {game.website && (
                <a
                  href={game.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold transition-colors hover:bg-blue-600"
                >
                  <ExternalLink size={16} />
                  Visit Website
                </a>
              )}

              <button
                onClick={handleFavorite}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-all active:scale-95 ${
                  isFavorite
                    ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                    : 'border-slate-700 bg-[#101624]/90 hover:border-blue-500 hover:text-blue-400'
                }`}
              >
                <Heart
                  size={17}
                  className={isFavorite ? 'fill-blue-500' : ''}
                />

                {isFavorite ? 'Favorited' : 'Add to Favorites'}
              </button>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-8 lg:col-span-2">
            {/* Description */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <FileText size={21} className="text-blue-500" />
                About the Game
              </h2>

              <p className="whitespace-pre-line text-sm leading-7 text-slate-300 sm:text-base">
                {(game.description_raw || 'No description available.').slice(
                  0,
                  700
                )}

                {game.description_raw?.length > 700 && (
                  <>
                    ...{' '}
                    <Link
                      to="/games"
                      className="font-medium text-[#007eff] hover:underline"
                    >
                      Read more
                    </Link>
                  </>
                )}
              </p>
            </section>

            {/* Game Information */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className={panelClass}>
                <Monitor size={22} className="mb-3 text-blue-500" />

                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Platforms
                </p>

                <p className="mt-2 text-sm font-semibold leading-6">
                  {platforms}
                </p>
              </div>

              <div className={panelClass}>
                <Gamepad2 size={22} className="mb-3 text-blue-500" />

                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Genres
                </p>

                <p className="mt-2 text-sm font-semibold leading-6">{genres}</p>
              </div>
            </section>

            {/* Media Gallery */}
            {gallery.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-bold">Media Gallery</h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {gallery.map((screenshot) => (
                    <div
                      key={screenshot.id}
                      className="group aspect-video overflow-hidden rounded-xl border border-slate-800 bg-[#101624]"
                    >
                      <img
                        src={screenshot.image}
                        alt={`${game.name} screenshot`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5">
            {/* Player Ratings */}
            <section className={panelClass}>
              <h3 className="mb-5 text-lg font-bold">Player Ratings</h3>

              <div className="flex items-center gap-4">
                <span className="text-5xl font-extrabold text-blue-500">
                  {game.rating != null ? Number(game.rating).toFixed(1) : '—'}
                </span>

                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < Math.round(game.rating || 0)
                            ? 'fill-blue-500 text-blue-500'
                            : 'text-slate-600'
                        }
                      />
                    ))}
                  </div>

                  <p className="mt-1 text-xs text-slate-400">
                    {(game.ratings_count || 0).toLocaleString()} ratings
                  </p>
                </div>
              </div>

              {/* Rating Distribution */}
              <div className="mt-6 space-y-3">
                {ratingBars.map((rating) => (
                  <div
                    key={rating.id}
                    className="flex items-center gap-3 text-xs"
                  >
                    <span className="w-3 text-slate-300">{rating.id}</span>

                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{
                          width: `${rating.percent}%`,
                        }}
                      />
                    </div>

                    <span className="w-10 text-right text-slate-400">
                      {Math.round(rating.percent)}%
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Tags */}
            {tags.length > 0 && (
              <section className={panelClass}>
                <h3 className="mb-4 text-lg font-bold">Tags</h3>

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:text-blue-400"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* System Requirements */}
            {sysReq && (
              <section className={panelClass}>
                <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-blue-400">
                  <Info size={18} />
                  System Requirements
                </h3>

                <p className="whitespace-pre-line text-sm leading-6 text-slate-400">
                  {sysReq}
                </p>
              </section>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
};

export default GamesDetails;
