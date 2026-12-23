import React from 'react'
import { useNavigate, useParams } from 'react-router';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate()
  return (
    <div className='text-5xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap'>CourseDetail {id}
    
<button
  onClick={() => navigate('/course')}
  className="px-4 py-2 text-sm font-medium text-yellow-600 border border-yellow-600 rounded-md hover:bg-yellow-600 hover:text-white transition-colors cursor-pointer"
>
  Back to Course
</button>     </div>
  )
}

export default CourseDetail