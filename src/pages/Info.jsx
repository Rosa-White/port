import React from 'react';
import { motion } from 'framer-motion';

const Info = () => {
  return (
    <div className='h-[91.2vh] w-full bg-purple-300 relative overflow-hidden justify-evenly text-black flex flex-row items-center'>
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}>
        <h1 className='text-5xl'>Technical Skills:-</h1>
        <ul className='gap-4 mt-8 flex flex-col text-2xl text-center'>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>ReactJs</li>
          <li>Node.js</li>
          <li>Python</li>
          <li>SQL</li>
          <li>C Programming</li>
          <li>Data Structures</li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}>
        <h1 className='text-5xl'>Soft Skills:-</h1>
        <ul className='gap-4 mt-8 flex flex-col text-2xl text-center'>
          <li>Communication</li>
          <li>Teamwork</li>
          <li>Problem-solving</li>
          <li>Time management</li>
          <li>Adaptability</li>
          <li>Critical thinking</li>
          <li>Leadership</li>
          <li>Creativity</li>
          <li>Customer Service</li>
        </ul>
      </motion.div>
    </div>
  );
}

export default Info;