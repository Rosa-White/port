import React from 'react';
import Total from './Total';
import { useState } from 'react';

const ReactMemo = () => {
    const [count, setCount] = React.useState(0);
    const [number, setNumber] = React.useState(10000000);

  console.log('App rendered');

  const handleIncrement = useCallback(() => {
    setCount(count + 1)
    console.log('Increment button clicked', count)
  }, [])

  return (
    <div>
      
      <h1>React Memo</h1>
      <h2>{count}</h2>
      <button onClick={handleIncrement}>Increment</button>

      <button onClick={() => setNumber(number - 1)}>Decrement Number</button>

      <h1>Total sum of {number} numbers: {total}</h1>

    </div>
  )
}

export default ReactMemo;
