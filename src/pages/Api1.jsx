import React from 'react';
import { useEffect } from 'react'
import { useState } from 'react';

const Api1 = () => {
  const [img, setImg] = useState("");

  const fetchDog = () => {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then(value => value.json())
      .then((data) => {setImg(data.message)})
  };

  useEffect(() => {
    fetchDog();
  }, []);

  return (
    <div className='text-center items-center flex flex-col bg-blue-300 h-screen'>
      <h1 className='text-5xl mt-4'>Dogs</h1>
      <button onClick={fetchDog} className='text-2xl border-2 border-black border-solid p-2 rounded-2xl m-7 bg-white'>Click Me!</button>
      <img src={img} alt="dog" className='h-96 w-96 border-4 border-black border-solid' />
    </div>
  );
};

export default Api1;