import { useForm } from 'react-hook-form';
import { nanoid } from 'nanoid';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router';
import { RecipeDataContext } from '../context/RecipeContext';
import { toast } from 'react-toastify';
const Create = () => {

  const {data, setData} = useContext(RecipeDataContext)

  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const onSubmit = (recipe) => {
    // console.log(recipe);
    recipe.id = nanoid();
    const copyData = [...data]
    copyData.push(recipe);
    setData(copyData);
    toast.success('Recipe created successfully!');

    reset();
    navigate('/recipes');

  };

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex items-center justify-center flex-col gap-y-3 py-5 px-14 border-2 border-rose-400 rounded-3xl w-fit mx-auto mt-10"
      >
        <input
          type="url"
          placeholder="Enter Image URL"
          className="w-125 block border-b outline-0 p-2"
          {...register('image')}
        />
        <input
          className="w-125 block border-b outline-0 p-2 "
          {...register('title')}
          type="text"
          placeholder="Recipe Title"
        />

        <input
          className="w-125 block border-b outline-0 p-2 "
          {...register('chef')}
          type="text"
          placeholder="Chef's Name"
        />

        <textarea
          className="block w-125 border-b outline-0 p-2 "
          {...register('description')}
          placeholder="Recipe Description..."
        ></textarea>

        <textarea
          className="block w-125 border-b outline-0 p-2 "
          {...register('ingredients')}
          placeholder="Write ingredients separated by commas..."
        ></textarea>

        <textarea
          className="block w-125 border-b outline-0 p-2 "
          {...register('instructions')}
          placeholder="Write cooking instructions..."
        ></textarea>

        <select
          className="block w-125 border-b outline-0 p-2 bg-zinc-800"
          {...register('categories')}
        >
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="dessert">Dessert</option>
          <option value="snacks">Snacks</option>
          <option value="beverages">Beverages</option>
        </select>
        <button
          type="submit"
          className="block mt-5 bg-rose-500 px-4 py-2 rounded-2xl text-white font-semibold cursor-pointer active:scale-95 active:bg-amber-700 transition-all duration-200 ease-in-out"
        >
          Create Recipe
        </button>
      </form>
    </div>
  );
};

export default Create;
