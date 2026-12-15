import React, { useContext } from 'react';
import { toast } from 'react-toastify';
import { RecipeDataContext } from '../context/RecipeContext';
import { useParams, useNavigate, Link } from 'react-router';
import { useForm } from 'react-hook-form';

const SingleRecipe = () => {
  const { data, setData } = useContext(RecipeDataContext);
  const params = useParams();
  const navigate = useNavigate();
  const recipe = data.find((r) => r.id == params.id);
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

  const labelClass =
    'mb-1.5 block text-xs font-semibold tracking-wide text-gray-400 uppercase';
  const fieldClass =
    'w-full rounded-lg border border-gray-800 bg-gray-900 px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500';

  const UpdateHandler = (recipe) => {
    const index = data.findIndex((r) => r.id == params.id);
    const copyData = [...data];
    copyData[index] = { ...copyData[index], ...recipe };
    setData(copyData);
    toast.success('Recipe updated successfully!');
    navigate('/recipes');
  };

  const deleteHandler = () => {
    const conf = confirm('Are you sure you want to delete this item?');
    if (conf) {
      const filterdata = data.filter((item) => item.id != params.id);
      setData(filterdata);
      navigate('/recipes');
      toast.success('Recipe deleted!!');
    } else {
      alert('element not deleted');
      toast.error('Recipe not deleted!!');
    }
  };

  return recipe ? (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* Left: Recipe Preview */}
      <div className="space-y-6 rounded-2xl border border-gray-800 bg-gray-950/75 p-6 shadow-xl lg:sticky lg:top-24 lg:col-span-6">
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
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {recipe.title}
            </h1>
          </div>
          <p className="text-sm font-medium text-red-400">By {recipe.chef}</p>
          {recipe.description && (
            <p className="text-sm leading-relaxed text-gray-300">
              {recipe.description}
            </p>
          )}
        </div>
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

        <form onSubmit={handleSubmit(UpdateHandler)} className="space-y-4">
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
              onClick={deleteHandler}
              className="flex-1 rounded-xl border border-red-500/40 bg-red-500/15 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
            >
              Delete Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
      <p className="text-lg font-semibold text-gray-300">Recipe not found</p>
      <Link
        to="/create-recipe"
        className="rounded-full bg-gray-800 px-5 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
      >
        Create Recipes
      </Link>
    </div>
  );
};

export default SingleRecipe;
