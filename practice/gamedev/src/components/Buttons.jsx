import React, { useState } from 'react';

const Buttons = () => {
  const titles = [
    'All Titles',
    'Trending Now',
    'New Releases',
    'RPG',
    'Action',
  ];

  const [active, setActive] = useState('All Titles');

  return (
    <div className="flex flex-wrap items-center gap-3 mt-12">
      {titles.map((title) => (
        <button
          key={title}
          onClick={() => setActive(title)}
          className={`
            rounded-lg px-4 py-1.5
            text-sm font-medium
            border cursor-pointer
            transition-all duration-300
            ${
              active === title
                ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-500/25'
                : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-violet-500 hover:text-white'
            }
          `}
        >
          {title}
        </button>
      ))}
    </div>
  );
};

export default Buttons;