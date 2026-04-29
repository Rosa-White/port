import React from 'react';
import { useEffect } from 'react'
import { useState } from "react";


const Api = () => {
  const [img, setImg] = useState()

    const btn = useEffect(() => {
          return () => {
            fetch("https://dog.ceo/api/breeds/image/random").then(value => value.json())
            .then((data) => {setImg(data.message)})
              console.log(data)
          };
        }, 
          []);

  return (
    <div>
      <h1>Dogs</h1>
      <button onClick={btn}>Click Me!</button>
      <img src={img}></img>
    </div>
  );
}

export default Api;

