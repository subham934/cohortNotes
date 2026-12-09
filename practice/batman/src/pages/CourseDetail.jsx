import React from 'react'
import { useParams } from 'react-router';

const CourseDetail = () => {
    const {cohortId} = useParams();
  return (
    <div>
      <h1>Course Detail</h1>
      <p>Course ID: {cohortId}</p>
    </div>
  )
}

export default CourseDetail