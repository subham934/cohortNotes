import { Link } from 'react-router';

const Home = () => {
  return (
    <div className="space-y-10 py-6">
      <section className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gray-950/70 px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-24">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-red-500/15 blur-3xl" />

        <div className="relative mx-auto max-w-2xl space-y-6">
          <span className="inline-block rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1 text-xs font-semibold tracking-wider text-red-400 uppercase">
            Your Culinary Notebook
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Discover, cook, and save your favorite recipes.
          </h1>

          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            Browse curated dishes from chefs around the world, edit ingredients
            to match your taste, or add your own signature creations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/recipes"
              className="rounded-full bg-red-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-600"
            >
              Explore Recipes
            </Link>
            <Link
              to="/create-recipes"
              className="rounded-full border border-gray-700 bg-gray-900 px-7 py-3 text-sm font-semibold text-gray-200 transition hover:border-gray-500 hover:bg-gray-800"
            >
              Create a Recipe
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
