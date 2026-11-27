import React, { useState } from 'react'

const Boolean = () => {
    let[isAvailable,setIsAvailable]=useState(true);

  return (
    <h2>Available :  {isAvailable ? "yes" : "no"}</h2>
  )
}

export default Boolean