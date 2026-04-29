import React, { useMemo } from 'react';

const Memo = () => {
    const [count, setCount] = React.useState(0);
    const [number, setNumber] = React.useState(10000000);

  console.log('App rendered');

  const total = useMemo(() => {
    let sum = 0
    for (let i = 0; i <= number; i++) {
      sum += i
    }
    return sum
  }, [number])

  return (
    <div>
      <h1>React Memo</h1>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <button onClick={() => setNumber(number - 1)}>Decrement</button>

      <h1>Total sum of {number} numbers: {total}</h1>

    </div>
  )
}

export default Memo;
