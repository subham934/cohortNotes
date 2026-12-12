import { useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { recipecontext } from '../context/RecipeContext';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const fieldClass =
  'w-full rounded-xl border border-gray-800 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500';

const labelClass =
  'mb-1.5 block text-xs font-semibold tracking-wide text-gray-300 uppercase';

const SingleRecipe = () => {
  const params = useParams();
  const { data, setData } = useContext(recipecontext);

  const recipe = data.find((recipe) => params.id == recipe.id);

  const navigate = useNavigate();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: recipe?.title,
      image: recipe?.image,
      chef: recipe?.chef,
      description: recipe?.description,
      ingredients: recipe?.ingredients,
      instructions: recipe?.instructions,
      categories: recipe?.categories,
    },
  });

  const SubmitHandler = (updatedRecipe) => {
    const recipeIndex = data.findIndex((item) => item.id == params.id);
    const copyData = [...data];
    copyData[recipeIndex] = { ...copyData[recipeIndex], ...updatedRecipe };
    setData(copyData);
    toast.success('Recipe updated successfully');
    navigate('/recipes');
  };

  const DeleteHandler = () => {
    const filterdata = data.filter((item) => item.id != params.id);
    setData(filterdata);
    toast.success('Recipe deleted successfully');
    navigate('/recipes');
  };

  return recipe ? (
    <div className="space-y-6">
      <Link
        to="/recipes"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition hover:text-white"
      >
        ← Back to Recipes
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Recipe Preview */}
        <div className="space-y-6 rounded-2xl border border-gray-800 bg-gray-950/75 p-6 shadow-xl lg:col-span-6">
          <div className="relative overflow-hidden rounded-xl bg-gray-900">
            {recipe.image ? (
              <img
                className="h-72 w-full object-cover sm:h-88"
                src={recipe.image}
                alt={recipe.title}
              />
            ) : (
              <div className="flex h-72 w-full items-center justify-center text-sm text-gray-500">
                No image available
              </div>
            )}
            {recipe.categories && (
              <span className="absolute top-3 left-3 rounded-full bg-red-500/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-white capitalize shadow-sm">
                {recipe.categories}
              </span>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {recipe.title}
              </h1>
            </div>
            <p className="text-sm font-medium text-red-400">
              By {recipe.chef}
            </p>
            {recipe.description && (
              <p className="text-sm leading-relaxed text-gray-300">
                {recipe.description}
              </p>
            )}
          </div>

          {recipe.ingredients && (
            <div className="rounded-xl border border-gray-800 bg-gray-900/70 p-4">
              <h2 className="mb-2 text-xs font-semibold tracking-wider text-red-400 uppercase">
                Ingredients
              </h2>
              <p className="text-sm leading-relaxed text-gray-300">
                {recipe.ingredients}
              </p>
            </div>
          )}

          {recipe.instructions && (
            <div className="rounded-xl border border-gray-800 bg-gray-900/70 p-4">
              <h2 className="mb-2 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                Instructions
              </h2>
              <p className="text-sm leading-relaxed text-gray-300">
                {recipe.instructions}
              </p>
            </div>
          )}
        </div>

        {/* Right: Edit Form */}
        <div className="rounded-2xl border border-gray-800 bg-gray-950/75 p-6 shadow-xl lg:col-span-6">
          <div className="mb-6 border-b border-gray-800 pb-4">
            <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              Manage
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Edit Recipe
            </h2>
          </div>

          <form onSubmit={handleSubmit(SubmitHandler)} className="space-y-4">
            <div>
              <label className={labelClass}>Image URL</label>
              <input
                className={fieldClass}
                {...register('image')}
                type="url"
                placeholder="Enter Image URL"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Recipe Title</label>
                <input
                  className={fieldClass}
                  {...register('title')}
                  type="text"
                  placeholder="Recipe Title"
                />
              </div>

              <div>
                <label className={labelClass}>Chef&apos;s Name</label>
                <input
                  className={fieldClass}
                  {...register('chef')}
                  type="text"
                  placeholder="Chef's Name"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Category</label>
              <select className={fieldClass} {...register('categories')}>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="supper">Supper</option>
                <option value="dinner">Dinner</option>
                <option value="dessert">Dessert</option>
                <option value="snacks">Snacks</option>
                <option value="beverages">Beverages</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Description</label>
              <textarea
                rows={3}
                className={fieldClass}
                {...register('description')}
                placeholder="Recipe description"
              />
            </div>

            <div>
              <label className={labelClass}>Ingredients</label>
              <textarea
                rows={3}
                className={fieldClass}
                {...register('ingredients')}
                placeholder="Write ingredients"
              />
            </div>

            <div>
              <label className={labelClass}>Instructions</label>
              <textarea
                rows={4}
                className={fieldClass}
                {...register('instructions')}
                placeholder="Recipe instructions"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500"
              >
                Update Recipe
              </button>

              <button
                type="button"
                onClick={DeleteHandler}
                className="flex-1 rounded-xl border border-red-500/40 bg-red-500/15 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                Delete Recipe
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  ) : (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
      <p className="text-lg font-semibold text-gray-300">Recipe not found</p>
      <Link
        to="/recipes"
        className="rounded-full bg-gray-800 px-5 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
      >
        Back to Recipes
      </Link>
    </div>
  );
};

export default SingleRecipe;
