import React from 'react'
import { useNavigate, useParams } from 'react-router';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className='flex flex-col items-center gap-6 mt-10'>
      <p className='text-4xl font-semibold whitespace-nowrap'>
        Course Detail <span className='text-yellow-600'>#{id}</span>
      </p>

      <button
        onClick={() => navigate('/course')}
        className='px-4 py-2 text-sm font-medium text-yellow-600 border border-yellow-600 rounded-md hover:bg-yellow-600 hover:text-white transition-colors cursor-pointer'
      >
        Back to Course
      </button>
    </div>
  );
};

export default CourseDetail;