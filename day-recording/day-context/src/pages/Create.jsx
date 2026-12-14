import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { nanoid } from 'nanoid';
import { recipecontext } from '../context/RecipeContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const fieldClass =
  'w-full rounded-xl border border-gray-800 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500';

const labelClass = 'mb-1.5 block text-xs font-semibold tracking-wide text-gray-300 uppercase';

const Create = () => {
  const navigate = useNavigate();
  const { data, setData } = useContext(recipecontext);
  const { register, handleSubmit, reset } = useForm();

  const SubmitHandler = (recipe) => {
    recipe.id = nanoid();
    const copyData = [...data]
    copyData.push(recipe)
    setData(copyData)
    localStorage.setItem('recipes', JSON.stringify(copyData))
    // setData([...data, recipe]);
    toast.success('New Recipe Created');
    reset();
    navigate('/recipes');
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-gray-800 bg-gray-950/75 p-6 shadow-xl sm:p-8">
        <div className="mb-6 border-b border-gray-800 pb-5">
          <p className="text-xs font-semibold tracking-wider text-red-400 uppercase">
            New Entry
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Create a Recipe
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Fill in the details below to add a recipe to your collection.
          </p>
        </div>

        <form onSubmit={handleSubmit(SubmitHandler)} className="space-y-5">
          <div>
            <label className={labelClass}>Image URL</label>
            <input
              className={fieldClass}
              {...register('image')}
              type="url"
              placeholder="https://example.com/dish.jpg"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Recipe Title</label>
              <input
                className={fieldClass}
                {...register('title')}
                type="text"
                placeholder="Classic Margherita Pizza"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Chef&apos;s Name</label>
              <input
                className={fieldClass}
                {...register('chef')}
                type="text"
                placeholder="Chef's Name"
                required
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
              placeholder="Short summary about this dish..."
            />
          </div>

          <div>
            <label className={labelClass}>Ingredients</label>
            <textarea
              rows={3}
              className={fieldClass}
              {...register('ingredients')}
              placeholder="Comma-separated ingredients..."
            />
          </div>

          <div>
            <label className={labelClass}>Instructions</label>
            <textarea
              rows={4}
              className={fieldClass}
              {...register('instructions')}
              placeholder="Step-by-step cooking instructions..."
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="w-full rounded-xl bg-red-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-600 sm:w-auto"
            >
              Save Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;
