import React, { useContext } from 'react'
import { UserDataContext } from '../context/UserContext';
import { PostDataContext } from '../context/PostContext';

const Sections = (props) => {
  const data = useContext(UserDataContext);
  const postData = useContext(PostDataContext);
  return (
    <div className="p-4 h-[90vh] bg-zinc-900 text-white">
        <h1 className="text-2xl font-bold">All Sections for {props.brand}</h1>
        <p>User: {data}</p>
        <div>
          <h2 className="text-xl font-bold mt-4">Posts</h2>
          {postData.map(post => (
            <div key={post.id} className="mt-2 p-2 border border-gray-700 rounded">
              <p><strong>{post.name} (@{post.username})</strong></p>
              <p>{post.post}</p>
              <p>Likes: {post.likes} | Comments: {post.comments}</p>
            </div>
          ))}
        </div>
    </div>
  )
}

export default Sections