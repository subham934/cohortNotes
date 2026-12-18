import React, { useEffect, useState } from 'react';
import Card from './components/Card';

const App = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [postData, setPostData] = useState(
    JSON.parse(localStorage.getItem('FormData')) || []
  );

  // const SubmitHandler = (e) => {
  //   e.preventDefault();

  //     const copyArr = [...postData];
  //     copyArr.push({ title, desc });
  //     setPostData(copyArr);
  //     setTitle('');
  //     setDesc('');
  // };

  const SubmitHandler = (e) => {
    e.preventDefault();

    const copyArr = [...postData];

    if (editIndex !== null) {
      copyArr[editIndex] = { title, desc };
      setEditIndex(null);
    } else {
      copyArr.push({ title, desc });
    }

    setPostData(copyArr);
    setTitle('');
    setDesc('');
  };

  const deleteData = (index) => {
    // const copyArr = [...postData];
    // copyArr.splice(index, 1);
    // setPostData(copyArr);

    setPostData(postData.filter((_, i) => i !== index));
  };

  // const editData = (index) => {
  //   const copyArr = [...postData];
  //   const item = copyArr[index];
  //   setTitle(item.title);
  //   setDesc(item.desc);
  //   copyArr.splice(index, 1);
  //   setPostData(copyArr);
  // };

  /**
   * Example of using filter to remove an item from an array
   * filter() creates a new array containing only the elements that satisfy a condition.
  const numbers = [10, 20, 30, 40, 50];
  const result = numbers.filter((num) => num !== 30);
  console.log(result); // [10, 20, 40, 50]
  */

  useEffect(() => {
    localStorage.setItem('FormData', JSON.stringify(postData));
  }, [postData]);

  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 flex flex-col md:flex-row">
      {/* Left Half: Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:border-r border-zinc-800">
        <form
          onSubmit={SubmitHandler}
          className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl shadow-black/50 flex flex-col gap-5"
        >
          <input
            type="text"
            placeholder="Enter Your Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 text-zinc-100 placeholder:text-zinc-500 border border-zinc-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
          <input
            type="text"
            placeholder="Enter Your Post description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 text-zinc-100 placeholder:text-zinc-500 border border-zinc-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />

          <button
            type="submit"
            className="px-7 self-center text-center py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium cursor-pointer active:scale-95 transition-all shadow-lg shadow-indigo-600/20"
          >
            {/* Create Post */}
            {editIndex !== null ? 'Update Post' : 'Create Post'}
          </button>
        </form>
      </div>

      {/* Right Half: Cards stacked top to bottom */}
      <div className="w-full md:w-1/2 md:h-screen overflow-y-auto p-8">
        <Card
          postData={postData}
          deleteData={deleteData}
          setEditIndex={setEditIndex}
          setTitle={setTitle}
          setDesc={setDesc}
        />
      </div>
    </div>
  );
};

export default App;
