import React, { useState } from 'react'

const ObjectExample = () => {
    let[userDetails,setUserDetails]=useState({id:7});

  return (
    <h2>User details Id is : {userDetails.id}</h2>
    // <h2>{Object.keys(userDetails)}</h2>
  )
}

export default ObjectExample