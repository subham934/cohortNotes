import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { nanoid } from 'nanoid';
import { recipecontext } from '../context/RecipeContext';

const Create = () => {
  const { data, setData } = useContext(recipecontext);
  const { register, handleSubmit, reset } = useForm();

  const SubmitHandler = (recipe) => {
    recipe.id = nanoid();
    // const copyData = [...data]
    // copyData.push(recipe);
    // setData(copyData);
    setData([...data, recipe]);

    reset();
  };

  return (
    <div>
      <form onSubmit={handleSubmit(SubmitHandler)}>
        <input
          className="border-b outline-0 p-2 block"
          {...register('image')}
          type="url"
          placeholder="Enter Image URL"
        />
        <small className="text-red-400">this is the error</small>
        <input
          className="border-b outline-0 p-2 block"
          {...register('chef')}
          type="text"
          placeholder="Chef's Name"
        />
        <input
          className="border-b outline-0 p-2 block"
          {...register('title')}
          type="text"
          placeholder="Recipe Title"
        />
        <textarea
          className="border-b outline-0 p-2 block"
          {...register('description')}
          placeholder="recipe description"
        ></textarea>
        <textarea
          className="border-b outline-0 p-2 block"
          {...register('ingredients')}
          placeholder="write ingredients"
        ></textarea>
        <textarea
          className="border-b outline-0 p-2 block"
          {...register('instructions')}
          placeholder="recipe instructions"
        ></textarea>
        <select
          className="border-b outline-0 p-2 block bg-gray-800"
          {...register('categories')}
        >
          <option value="cat1">Category 1</option>
          <option value="cat2">Category 2</option>
          <option value="cat3">Category 3</option>
        </select>
        <button className="block  mt-5 bg-gray-900 px-4 py-2 rounded-2xl ">
          Save Recipe
        </button>
      </form>
    </div>
  );
};

export default Create;
