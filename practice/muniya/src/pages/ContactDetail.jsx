import React from 'react'
import { useParams } from 'react-router'
const ContactDetail = () => {
  const { id } = useParams();
  return (
    <div>ContactDetail with the id : {id}</div>
  )
}

export default ContactDetail