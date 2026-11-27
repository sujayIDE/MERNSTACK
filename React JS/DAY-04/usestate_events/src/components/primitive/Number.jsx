import React, { useState } from 'react'

const Number = () => {
    let[number,setNumber]=useState(10);
  return (
   <h2>Number value is  : {number}</h2>
  )
}

export default Number