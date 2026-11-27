import React, { useState } from 'react'

const String = () => {
    let[username,setUsername]=useState("Sujay");

  return (
    <h2>{username} Welcome to the React</h2>
  )
}

export default String