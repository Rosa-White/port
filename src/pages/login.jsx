// import React from 'react'

// const Login = ({isloggedin, username}) => {
//    const message= <h1 className='text-2xl h-10 text-center  bg-emerald-700 w-full'>Welcome {username}</h1>
//    const login = <h1 className='text-2xl h-10 text-center  bg-red-700 w-full'>Please login</h1>

//    return(isloggedin ? message : login)
// }

// export default Login

import React from 'react';
import { useState } from 'react';

const Login = () => {
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");

   const handleSubmit = (e) => {
      e.preventDefault();
      console.log("Username:", username);
      console.log("Password:", password);

      setUsername("");
      setPassword("");
   };

   return (
      <div className='flex flex-col items-center justify-center w-screen bg-green-200 h-[90vh]'>
         <div className='flex flex-col items-center justify-center gap-4 border-2 bg-white border-black p-10 rounded-[15px] align-middle'>
            <h1 className='text-3xl'>Login</h1>
            <form className='flex flex-col gap-4 mt-6' onSubmit={handleSubmit}>
               <label htmlFor="username" className='text-xl'>Username:</label>
               <input
                  type="text"
                  placeholder='Username...'
                  value={username}
                  className='border-2 w-fit border-black p-2 rounded-[15px]'
                  onChange={(e) => {
                     setUsername(e.target.value);
                  }} />
               <label htmlFor="password" className='text-xl'>Password:</label>
               <input
                  type="password"
                  placeholder='Password...'
                  value={password}
                  className='border-2 w-fit border-black p-2 rounded-[15px]'
                  onChange={(e) => {
                     setPassword(e.target.value);
                  }} />
               <button type='submit' className='border-2  border-red-500 bg-red-500 text-white w-fit p-2.5 rounded-[15px]'>Login</button>
            </form>
         </div>
      </div>
   );
}

export default Login;
