import React from 'react';
import { useForm } from 'react-hook-form';

console.log('App Renderinggggggg');

const inputClass =
  'px-4 py-2 rounded-md bg-zinc-700 outline-none border border-zinc-600 focus:border-blue-500 w-125 text-lime-100';

const Card = () => {
  const { register, handleSubmit, reset } = useForm();

  const submitForm = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div>
      <div className="w-full min-h-screen bg-gray-700 text-white flex justify-center items-center p-4">
        <form
          onSubmit={handleSubmit(submitForm)}
          className="w-full max-w-xl flex flex-col gap-5 bg-zinc-800 p-8 rounded-3xl shadow-xl"
        >
          <div className="flex flex-col items-center justify-center text-center gap-2 mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-500">
              Get in touch
            </span>

            <h1 className="text-3xl font-bold tracking-tight text-fuchsia-500">
              Let's talk.
            </h1>

            <p className="text-sm max-w-sm leading-relaxed text-teal-500">
              Have a question or an idea? Fill out the form below and let's make
              something great together.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-sm text-sky-300">
              Full name
            </label>
            <input
              id="name"
              {...register('name')}
              className={inputClass}
              type="text"
              placeholder="John Doe"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm text-sky-300">
              Email
            </label>
            <input
              id="email"
              {...register('email')}
              className={inputClass}
              type="email"
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="phone" className="text-sm text-sky-300">
              Phone number
            </label>
            <input
              id="phone"
              {...register('phone')}
              className={inputClass}
              type="tel"
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="message" className="text-sm text-sky-300">
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              {...register('message')}
              className={`${inputClass} resize-none`}
              placeholder="Write your message"
            />
          </div>

          <button
            className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 font-medium active:scale-95"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Card;
