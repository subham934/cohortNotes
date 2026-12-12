import { Link } from 'react-router';

const About = () => {
  return (
    <div className="mx-auto max-w-3xl py-6">
      <div className="space-y-6 rounded-3xl border border-gray-800 bg-gray-950/70 p-8 shadow-xl sm:p-10">
        <span className="inline-block rounded-full border border-gray-700 bg-gray-900 px-3.5 py-1 text-xs font-semibold tracking-wider text-red-400 uppercase">
          About RecipeBox
        </span>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Built for home cooks &amp; recipe collectors.
        </h1>

        <p className="text-base leading-relaxed text-gray-300">
          RecipeBox is a lightweight React recipe manager powered by Context
          API, React Router, and React Hook Form. You can browse dishes, inspect
          full ingredients and preparation steps, update recipes on the fly, or
          publish new ones in seconds.
        </p>

        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-800 bg-gray-900/80 p-4">
            <h2 className="text-sm font-semibold text-white">Browse</h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              Explore 30+ curated dishes across breakfast, lunch, dinner, and
              desserts.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-800 bg-gray-900/80 p-4">
            <h2 className="text-sm font-semibold text-white">Create</h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              Save your own recipes with photos, ingredients, and instructions.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-800 bg-gray-900/80 p-4">
            <h2 className="text-sm font-semibold text-white">Customize</h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              Edit or remove any recipe anytime from its detail view.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <Link
            to="/recipes"
            className="inline-block rounded-full bg-red-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            View All Recipes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
