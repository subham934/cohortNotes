import { Link } from 'react-router';

export const RecipeCard = (props) => {
  const { id, title, description, image, chef, categories } = props.recipe;

  return (
    <Link
      to={`/recipes/details/${id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-950/75 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-gray-600 hover:shadow-2xl"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-900">
        {image ? (
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            src={image}
            alt={title}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-gray-500">
            No image
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />

        {categories && (
          <span className="absolute top-3 left-3 rounded-full bg-red-500/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-white capitalize shadow-sm">
            {categories}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="line-clamp-1 text-lg font-bold tracking-tight text-white">
          {title}
        </h2>
        <small className="text-xs font-medium tracking-wide text-red-400">
          By {chef}
        </small>
        <p className="mt-1 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-400">
          {description?.slice(0, 100)}
          {description?.length > 100 ? '...' : ''}{' '}
          <span className="font-semibold text-blue-400 transition-colors group-hover:text-blue-300">
            Read More →
          </span>
        </p>
      </div>
    </Link>
  );
};
