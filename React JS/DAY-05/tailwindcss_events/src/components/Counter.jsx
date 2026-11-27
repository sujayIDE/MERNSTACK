import React, { useState } from 'react'

const Counter = () => {

  let [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <section>
      <p className='text-center py-10 font-bold'>Count is : {count}</p>
      <hr />
      <section className='w-full h-[40vh] flex justify-center items-center gap-4'>
     <button className='font-bold border-2 px-8 rounded-lg cursor-pointer hover:bg-black hover:text-white border-black' onClick={increment}>Increment</button>
      <button className='font-bold border-2 px-8 rounded-lg cursor-pointer hover:bg-black hover:text-white border-black' onClick={decrement}>Decrement</button>
      <button className='font-bold border-2 px-8 rounded-lg cursor-pointer hover:bg-black hover:text-white border-black' onClick={reset}>Reset</button>
      </section>
    </section>
  )
}

export default Counter