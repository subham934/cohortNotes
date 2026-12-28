import React from 'react'
import useUser from './hooks/useUser';
const App = () => {
  const { data, loading, error } = useUser();

  return (

    <div className='w-full min-h-screen bg-zinc-900 text-white'>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {data && data.map((user) => (
          <p className='text-yellow-300 text-4xl px-10 py-5' key={user.id}>{user.name}</p>
        ))}
    </div>
  )
}

export default App