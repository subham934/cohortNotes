import React, { useContext } from 'react';
import { useNavigate, useParams } from 'react-router';
import { RecipeDataContext } from '../context/RecipeContext';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
const SingleRecipe = () => {
  const params = useParams();
  const { data, setData } = useContext(RecipeDataContext);

  const recipe = data.find((recipe) => params.id == recipe.id);
  const { register, handleSubmit } = useForm({
    defaultValues: {
      image: recipe?.image,
      title: recipe?.title,
      chef: recipe?.chef,
      description: recipe?.description,
      ingredients: recipe?.ingredients,
      instructions: recipe?.instructions,
      categories: recipe?.categories,
    },
  });

  const navigate = useNavigate();
  const SubmitHandler = (recipe) => {
    const index = data.findIndex((recipe) => params.id == recipe.id);
    const copyData = [...data];
    copyData[index] = { ...copyData[index], ...recipe };
    setData(copyData);
    toast.success('Recipe updated successfully');
    navigate('/recipes');
  };

  const DeleteHandler = () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this recipe?'
    );
    if (!confirmDelete) return;
    const index = data.findIndex((recipe) => params.id == recipe.id);
    const copyData = [...data];
    copyData.splice(index, 1);
    setData(copyData);
    toast.success('Recipe deleted successfully');
    navigate('/recipes');
  };

  return recipe ? (
    <div className="min-h-screen w-full bg-zinc-900 px-6 py-10 md:px-12 lg:px-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 md:flex-row md:items-start">
        {/* Preview */}
        <div className="w-full md:w-1/2">
          <div className="overflow-hidden rounded-3xl border border-zinc-700 bg-zinc-800 shadow-2xl md:sticky md:top-10">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="h-80 w-full object-cover md:h-96"
            />
            <div className="p-6">
              <h1 className="text-3xl leading-tight font-black text-white md:text-5xl">
                {recipe.title}
              </h1>
              <p className="mt-2 text-sm font-medium tracking-wide text-rose-400 uppercase">
                by {recipe.chef}
              </p>
            </div>
          </div>
        </div>

        {/* Edit form */}
        <div className="w-full md:w-1/2">
          <form
            onSubmit={handleSubmit(SubmitHandler)}
            className="flex w-full flex-col gap-5 rounded-3xl border-2 border-rose-400 bg-zinc-800/60 px-8 py-8 shadow-xl backdrop-blur-sm"
          >
            <h2 className="text-center text-2xl font-bold text-white">
              Edit Recipe
            </h2>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                Image URL
              </label>
              <input
                type="url"
                placeholder="Enter Image URL"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900 p-3 text-white outline-none transition-colors focus:border-rose-400"
                {...register('image')}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                Recipe Title
              </label>
              <input
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900 p-3 text-white outline-none transition-colors focus:border-rose-400"
                {...register('title')}
                type="text"
                placeholder="Recipe Title"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                Chef's Name
              </label>
              <input
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900 p-3 text-white outline-none transition-colors focus:border-rose-400"
                {...register('chef')}
                type="text"
                placeholder="Chef's Name"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                Description
              </label>
              <textarea
                className="w-full resize-none rounded-lg border border-zinc-600 bg-zinc-900 p-3 text-white outline-none transition-colors focus:border-rose-400"
                rows={3}
                {...register('description')}
                placeholder="Recipe Description..."
              ></textarea>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                Ingredients
              </label>
              <textarea
                className="w-full resize-none rounded-lg border border-zinc-600 bg-zinc-900 p-3 text-white outline-none transition-colors focus:border-rose-400"
                rows={3}
                {...register('ingredients')}
                placeholder="Write ingredients separated by commas..."
              ></textarea>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                Instructions
              </label>
              <textarea
                className="w-full resize-none rounded-lg border border-zinc-600 bg-zinc-900 p-3 text-white outline-none transition-colors focus:border-rose-400"
                rows={3}
                {...register('instructions')}
                placeholder="Write cooking instructions..."
              ></textarea>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                Category
              </label>
              <select
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900 p-3 text-white outline-none transition-colors focus:border-rose-400"
                {...register('categories')}
              >
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="dessert">Dessert</option>
                <option value="snacks">Snacks</option>
                <option value="beverages">Beverages</option>
              </select>
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-2xl bg-green-500 px-4 py-3 font-semibold text-white shadow-lg transition-all duration-200 ease-in-out hover:bg-green-600 active:scale-95 active:bg-amber-700"
              >
                Update Recipe
              </button>
              <button
                type="button"
                className="flex-1 cursor-pointer rounded-2xl bg-rose-500 px-4 py-3 font-semibold text-white shadow-lg transition-all duration-200 ease-in-out hover:bg-rose-600 active:scale-95 active:bg-amber-700"
                onClick={DeleteHandler}
              >
                Delete Recipe
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  ) : (
    <p className="flex h-screen w-full items-center justify-center text-xl font-semibold text-zinc-400">
      Loading...
    </p>
  );
};

export default SingleRecipe;
