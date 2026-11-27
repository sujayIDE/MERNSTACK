import React from 'react'
import "../App.css"

const Css = () => {
    let internalCss={color:"red", backgroundColor:"yellow"};
  return (
   <section>
    <p style={{color:"red", backgroundColor:"yellow"}}>Inline CSS</p>
    <p style={internalCss}>Internal CSS</p>
    <p className='externalCss'>External CSS</p>
    <p className='text-red-500 bg-yellow-500'>Tailwind CSS</p>
   </section>
  )
}

export default Css