import React from 'react'
import Number from './components/primitive/Number'
import String from './components/primitive/String'
import Boolean from './components/primitive/Boolean'
import Array from './components/non-primitive/Array'
import Object from './components/non-primitive/ObjectExample'
import Counter from './components/primitive/Counter'

const App = () => {
  return (
    <main>
      <h2>Primitive data types</h2>
      <hr />
      <Number/>
      <String/>
      <Boolean/>

      <h2>Non-Primitive data types</h2>
      <hr />
       <Array/>
       <Object/>
       <Counter/>

    </main>
  )
}

export default App