// import React from "react";
// import Card from "./components/Card.jsx";

// const App = () => {
//   const persons = [
//     {
//       id: 1,
//       name: "Anasthesia",
//       age: 20,
//       url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     },
//     {
//       id: 1,
//       name: "Polina",
//       age: 19,
//       url: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGZhc2hpb24lMjBtb2RlbHN8ZW58MHx8MHx8fDA%3D",
//     },
//   ];

//   return (
//     <div className="app">
//       <Card data={persons} status="follow" />
//     </div>
//   );
// };

// export default App;

import React, { useState } from 'react';
import Card from './components/Card';

const App = () => {
  // let a = 10;
  const [value, setValue] = useState(0);
  const [postData, setPostData] = useState([
    {
      id: 1,
      name: 'Arjun Mehta',
      desc: 'Just deployed my first full-stack app 🚀 feels unreal!',
      likeCount: 0,
    },
    {
      id: 2,
      name: 'Priya Sharma',
      desc: 'Golden hour at Bandra Worli Sea Link 🌅 Mumbai never disappoints.',
      likeCount: 0,
    },
    {
      id: 3,
      name: 'Kabir Singh',
      desc: 'Finally cracked the DSA round — hard work pays off 💪',
      likeCount: 0,
    },
  ]);

  const like = (id) => {
    setPostData((prev) => {
      return prev.map((item) => {
        return item.id === id
          ? { ...item, likeCount: item.likeCount + 1 }
          : item;
      });
    });
  };

  const dislike = (id) => {
    setPostData((prev) => {
      return prev.map((item) => {
        return item.id === id
          ? { ...item, likeCount: item.likeCount > 0 ? item.likeCount - 1 : 0 }
          : item;
      });
    });
  };

  return (
    <>
      <div className="bg-gray-600 w-full h-screen flex flex-col items-center gap-5">
        <h1 className="text-4xl text-white">{value}</h1>

        <div className="flex gap-5 items-center ">
          <button
            onClick={() => setValue(value + 1)}
            className="px-8 py-3 rounded-md bg-blue-500 active:scale-95"
          >
            +1
          </button>

          <button
            onClick={() => setValue(value > 0 ? value - 1 : 0)}
            className="px-8 py-3 rounded-md bg-blue-500 active:scale-95"
          >
            -1
          </button>
        </div>
        <Card postData={postData} like={like} dislike={dislike} />
      </div>
    </>
  );
};

export default App;
