import React, { useState, useEffect } from 'react';

const Effect = () => {
    const [count, setCount] = useState(0)
    const [num, setNum] = useState(0)
    const [data, setData] = useState([])

    const inc = () => {
        setCount(count + 1)
    }
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos/1")
            .then(res => res.json())
            .then(data => setData(data))
    }, [count])

    return (
        <div className='flex flex-col justify-center items-center gap-5 mt-4'>
            <h1 className='text-5xl'>Count</h1>
            <h2 className='text-3xl'>{count}</h2>
            <div className='flex flex-row gap-5'>
                <button onClick={inc} className='text-2xl border-2 border-black w-fit h-fit p-2 rounded-[15px]'>Increment</button>
                <button onClick={() => {
                    setCount(count - 1)
                }} className='border-2 text-2xl border-black w-fit h-fit p-2 rounded-[15px]'>Decrement</button>
            </div>
            <h1 className='text-5xl'>Even Count</h1>
            <h2 className='text-3xl'>{num}</h2>
            <div className='flex flex-row gap-5'>
                <button onClick={() => {
                    setNum(num + 2)
                }} className='border-2 text-2xl border-black w-fit h-fit p-2 rounded-[15px]'>Increment</button>
                <button onClick={() => {
                    setNum(num - 1)
                }} className='border-2 text-2xl border-black w-fit h-fit p-2 rounded-[15px]'>Decrement</button>
            </div>
        </div>
    );
}

export default Effect;
