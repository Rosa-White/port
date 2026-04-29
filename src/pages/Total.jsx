import React from 'react'

const Total = React.memo(({ number }) => {

 const total = () => {
        let sum = 0
        for (let i = 0; i <= number; i++) {
            sum += i
        }
        return sum
    }

    console.log('Total component rendered', number);
    
  return (
    <div>
        <h1>Total sum of {number} numbers: {total()}</h1>
    </div>
  )
   
})

export default Total