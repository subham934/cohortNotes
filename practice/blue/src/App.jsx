// import React, { useRef } from 'react';

// const inputClass =
//   'px-4 py-2 rounded-md bg-zinc-700 outline-none border border-zinc-600 focus:border-blue-500';

// const App = () => {
//   console.log('first');

//   // const inputRef1 = React.useRef();
//   // const inputRef2 = React.useRef();
//   // const inputRef3 = React.useRef();
//   // const inputRef4 = React.useRef();

//   const inputRef = useRef({});
//   console.log(inputRef);
  
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(inputRef.current.name.value);
//     console.log(inputRef.current.email.value);
//     console.log(inputRef.current.phone.value);
//     console.log(inputRef.current.message.value);
//     // console.log(inputRef1.current.value);
//     // console.log(inputRef2.current.value);
//     // console.log(inputRef3.current.value);
//     // console.log(inputRef4.current.value);
//   };

//   return (
//     <div className="w-full min-h-screen bg-gray-700 text-white flex justify-center items-center p-4">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md flex flex-col gap-5 bg-zinc-800 p-8 rounded-3xl shadow-xl"
//       >
//         <div className="flex flex-col gap-1 justify-center items-center">
//           <h1 className="text-2xl font-semibold">Contact Form</h1>
//           <p className="text-sm text-zinc-400">
//             Fill in the details below and we'll get back to you.
//           </p>
//         </div>

//         <div className="flex flex-col gap-1">
//           <label htmlFor="name" className="text-sm text-zinc-300">
//             Full name
//           </label>
//           <input
//             // ref={inputRef1}
//             id="name"
//             ref={(e) => (inputRef.current.name = e)}
//             className={inputClass}
//             type="text"
//             placeholder="John Doe"
//           />
//         </div>

//         <div className="flex flex-col gap-1">
//           <label htmlFor="email" className="text-sm text-zinc-300">
//             Email
//           </label>
//           <input
//             // ref={inputRef2}
//             ref={(e) => (inputRef.current.email = e)}
//             id="email"
//             className={inputClass}
//             type="email"
//             placeholder="you@example.com"
//           />
//         </div>

//         <div className="flex flex-col gap-1">
//           <label htmlFor="phone" className="text-sm text-zinc-300">
//             Phone number
//           </label>
//           <input
//             // ref={inputRef3}
//             ref={(e) => (inputRef.current.phone = e)}
//             id="phone"
//             className={inputClass}
//             type="tel"
//             placeholder="+91 98765 43210"
//           />
//         </div>

//         <div className="flex flex-col gap-1">
//           <label htmlFor="message" className="text-sm text-zinc-300">
//             Message
//           </label>
//           <textarea
//             // ref={inputRef4}
//             ref={(e) => (inputRef.current.message = e)}
//             id="message"
//             rows="4"
//             className={`${inputClass} resize-none`}
//             placeholder="Write your message"
//           />
//         </div>

//         <button
//           className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 font-medium"
//           type="submit"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default App;




import React from 'react'
import Card from './Card'

const App = () => {
  return (
    <div className="w-full min-h-screen bg-gray-700 text-white flex justify-center items-center p-4">
      <Card />
    </div>
  )
}

export default App