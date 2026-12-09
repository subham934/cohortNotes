import React from 'react'
import { useParams } from 'react-router';

const AnyCourse = () => {
    const {cohortId} = useParams();
  return (
    <div>
        <h1>Any Course Page</h1>
        <p>Course ID: {cohortId}</p>
    </div>
  )
}

export default AnyCourse