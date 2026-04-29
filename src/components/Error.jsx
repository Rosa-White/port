import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => {
  return (
    <div className='min-h-screen w-screen bg-red-300 flex flex-col items-center justify-center'>
      <h1>404 - Page Not Found</h1>
      <button><Link to='/'>Go To Home</Link></button>
    </div>
  );
}

export default Error;
