import React from 'react';
import { useState } from 'react';

const avatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&fit=crop&q=80",
];


const Card = ({ postData, like, count, dislike }) => {

  return (
    <div className="w-full h-screen flex items-center justify-center gap-5">
      {postData.map((item) => (
        <div
          key={item.id}
          className="card px-5 flex flex-col justify-center items-center w-90 h-60 bg-zinc-200 rounded-md border-solid border-blue-500 border-[5px] "
        >
          <img
            className="w-20 h-20 rounded-full "
            src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
          />
          <h1>{item.name}</h1>
          <p className="text-center">{item.desc}</p>
          <p className="flex justify-center items-center">
            likeCount : {count}
          </p>
          <div className="w-full flex justify-center items-center gap-2">
            <button onClick={like} className="px-8 py-3 bg-blue-500 rounded-md">
              Like
            </button>
            <button onClick={dislike} className="px-8 py-3 bg-red-500 rounded-md">Dislike</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
