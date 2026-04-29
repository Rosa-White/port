import React,{useRef, useState} from 'react'

const Ref = () => {
  const nameRef = useRef(null);
  const ageRef = useRef(null);
  const passwordRef = useRef(null);
   
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value , ageRef.current.value , passwordRef.current.value)
  }
   return( 
    <div className='bg-gray-500 h-screen w-full flex items-center justify-center flex-col text-2xl gap-7'>
      <h1 className='text-5xl'>Ref Example</h1>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="name">Name:   </label>
        <input type='text' placeholder='Enter Your Name' ref={nameRef} className='border-2 border-black bg-white p-1'/>
        <br /> <br />
        <label htmlFor="age">Age:   </label>
        <input type='number' placeholder='Enter Your Age' ref={ageRef} className='border-2 border-black bg-white p-1'/>
        <br /> <br />
        <label htmlFor="password">Password:   </label>
        <input type='password' placeholder='Enter Your Password' ref={passwordRef} className='border-2 border-black bg-white p-1'/>
        <br /> <br />
        <button type='submit' className='p-2 border-black border-2 rounded-2xl bg-black text-white'>Submit</button>
      </form>
    </div>
  )
}

export default Ref
