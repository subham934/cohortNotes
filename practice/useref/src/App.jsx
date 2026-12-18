import { useState, useRef } from 'react';
const App = () => {
  console.log('App Rendering');
  
  
  const inputRef = useRef();
  const ageRef = useRef();

  // const [name, setName] = useState('');
  // const [age, setAge] = useState('');
  // const [formData, setFormData] = useState([]);

  // const submitHandler = (e) => {
  //   e.preventDefault();
  //   const newArr = [...formData];
  //   newArr.push({ name, age });
  //   setFormData(newArr);
  //   // console.log(name, age);
  //   setName('');
  //   setAge('');
  // };

  const handleForm = (e)=>{
    e.preventDefault();
      console.log(inputRef.current.value);
      console.log(ageRef.current.value);

  }
  return (
    <div className="w-full min-h-screen bg-gray-700 text-white flex justify-center items-center ">
      <form
        // onSubmit={submitHandler}
        onSubmit={handleForm}
        className="w-70 h-70 bg-zinc-800 rounded-3xl flex flex-col items-center justify-center gap-5"
      >
        <input
          ref={inputRef}
          name="name"
          className="px-4 py-2 rounded-md bg-zinc-700 outline-none border border-white"
          type="text"
          placeholder="Enter Your Name"
          // value={name}
          // onChange={(e) => setName(e.target.value)}
        />

        <input
          ref={ageRef}
          className="px-4 py-2 rounded-md bg-zinc-700 outline-none border border-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          type="number"
          placeholder="Enter Your Age"
          // value={age}
          // onChange={(e) => setAge(e.target.value)}
        />
        <input
          className="px-4 py-2 rounded-md bg-indigo-500 cursor-pointer outline-none active:scale-105"
          type="submit"
          value="Submit"
        />
      </form>
    </div>
  );
};

export default App;
