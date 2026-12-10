import React from 'react'
import { useParams } from 'react-router'

const AnyContact = () => {
    const { id } = useParams();
  return (
    <div>AnyContact with the id : {id}</div>
  )
}

export default AnyContact