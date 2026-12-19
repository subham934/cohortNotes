import React from 'react'
import {useForm} from 'react-hook-form'


console.log("App Renderinggggggg")

const inputClass =
  'px-4 py-2 rounded-md bg-zinc-700 outline-none border border-zinc-600 focus:border-blue-500';


const Card = () => {
    
    const {register, handleSubmit, reset} = useForm();
  

    const onSubmit = (data) => {
        console.log(data);
        reset();
    };

    return (
    <div>
        <div className="w-full min-h-screen bg-gray-700 text-white flex justify-center items-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md flex flex-col gap-5 bg-zinc-800 p-8 rounded-3xl shadow-xl"
      >
        <div className="flex flex-col gap-1 justify-center items-center">
          <h1 className="text-2xl font-semibold">Contact Form</h1>
          <p className="text-sm text-zinc-400">
            Fill in the details below and we'll get back to you.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm text-zinc-300">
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
          <label htmlFor="email" className="text-sm text-zinc-300">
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
          <label htmlFor="phone" className="text-sm text-zinc-300">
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
          <label htmlFor="message" className="text-sm text-zinc-300">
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
  )
}

export default Card