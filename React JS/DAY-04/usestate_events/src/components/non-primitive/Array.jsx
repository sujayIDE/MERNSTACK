import React, { useState } from 'react'

const Array = () => {
    let[marks,setMarks]=useState([1,2,3,4,5,6,7]);

  return (
    <section>
        {
            marks.map(mark=><p>Marks are - {mark}</p>)
        }
    </section>
  )
}

export default Array