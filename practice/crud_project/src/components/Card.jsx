
import React from 'react';
import { X, Pencil  } from 'lucide-react';

const Card = ({ postData, deleteData, setEditIndex, setTitle, setDesc }) => {
  return (
    <div className="w-full flex flex-col gap-4">
      {postData.map((post, index) => (
        <div
          key={index}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl shadow-black/40 flex justify-between items-start gap-4"
        >
          {/* Left Side: Post Data */}
          <div className="flex flex-col gap-2 min-w-0">
            <h1 className="text-lg font-semibold text-zinc-100 wrap-break-words">
              {post.title}
            </h1>

            <p className="text-sm text-zinc-400 wrap-break-word">
              {post.desc}
            </p>
          </div>

          {/* Right Side: X Button */}
          <div className="shrink-0 flex flex-col justify-between items-center gap-3">

<button
            type="button"
            onClick={() => deleteData(index)}
            className="shrink-0 text-red-500 active:scale-95 transition-colors cursor-pointer"
            aria-label="Delete post"
            >
            <X size={22} />
          </button>

          <button
            type="button"
            // onClick={() => editData(index)}
            o  onClick={() => {
    setTitle(post.title);
    setDesc(post.desc);
    setEditIndex(index);
  }}
            className="shrink-0 text-blue-500 active:scale-95 transition-colors cursor-pointer"
            aria-label="Edit post"
            >
            <Pencil size={22} />
          </button>
            </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
