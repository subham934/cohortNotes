import React from 'react'
import { useParams } from 'react-router'

const RandomAbout = () => {
    const {id} = useParams()
  return (
    <div>RandomAbout name is {id}</div>
  )
}

export default RandomAbout