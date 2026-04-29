import React, { useState, useEffect, use } from 'react'

const Effect = () => {

    const [count, setCount] = useState(0)
    const [number, setNumber] = useState(20)
    const [data, setData] = useState([])

    // useffect hook => it is used to manipulate the DOM and fetch APIs and Real-time Subcriptions

    // syntax of Useeffect => useEffect(fn)

    //  3 use cases =>
    //  1. without array dependency  => it will re-render the component every time
    // 2. with empty dependency => it will render the component only once when the site it loaded
    // 3. with variable or fn as dependency => it will only render when the state of variable will change

    // useEffect(() => {
    //     console.log("Effect is mounted");
    // }, [ number])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos/1")
            .then(res => res.json())
            .then(data => setData(data))
    } , [count])
    const handleClick = () => {
        setCount(count + 1)
    }
    return (
        <div className='flex justify-center flex-col bg-amber-400 items-center'>
            <h1>usage of useffect</h1>
            <h2>{count}</h2>

            <button
                onClick={handleClick}
            >Increment</button>

            <h2>{number}</h2>
            <button onClick={() => setNumber(number - 1)}>Decrement</button>

            {/* {data.map((element, index) => {
                
            })} */}
        </div>
    )
}

export default Effect