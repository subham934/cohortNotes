import React from 'react';

const avatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&fit=crop&q=80",
];

const Card = ({ postData, like, dislike }) => {
  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-5 p-5">
      {postData.map((item, index) => (
        <div
          key={item.id}
          className="card p-5 flex flex-col justify-center items-center gap-3 w-80 bg-zinc-200 rounded-md border-solid border-blue-500 border-[5px]"
        >
          <img
            className="w-20 h-20 rounded-full object-cover"
            src={avatars[index % avatars.length]}
            alt={item.name}
          />
          <h1 className="font-bold text-lg">{item.name}</h1>
          <p className="text-center text-sm">{item.desc}</p>
          <p className="flex justify-center items-center font-medium">
            likeCount : {item.likeCount}
          </p>
          <div className="w-full flex justify-center items-center gap-2">
            <button
              onClick={() => like(item.id)}
              className="px-6 py-2 bg-blue-500 text-white rounded-md active:scale-95"
            >
              Like
            </button>
            <button
              onClick={() => dislike(item.id)}
              className="px-6 py-2 bg-red-500 text-white rounded-md active:scale-95"
            >
              Dislike
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;