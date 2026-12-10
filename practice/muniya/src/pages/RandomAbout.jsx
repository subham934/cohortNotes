import React from 'react'
import { useParams } from 'react-router'

const RandomAbout = () => {
    const { random } = useParams();
  return (
    <div>RandomAbout with the id : {random}</div>
  )
}

export default RandomAbout