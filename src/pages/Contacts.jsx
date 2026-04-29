import React from 'react';
import { motion } from 'framer-motion';

const Contacts = () => {
  return (
    <div className='relative overflow-hidden h-[91.2vh] bg-purple-300 text-black flex flex-col items-center justify-center'>
      <motion.div className='text-center'
          initial={{ opacity: 0, y: 100}}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}>
        <h2 className='text-7xl font-bold mb-8'>Contact:</h2>
        <p className='text-gray-400 text-2xl mb-4'>📧 <a href='mailto:rose1790@gmail.com' className='text-black hover:text-shadow-pink-400'>rose1790@gmail.com</a></p>
        <p className='text-gray-400 text-2xl mb-4'>📧 <a href='mailto:rose1234@yahoo.com' className='text-black hover:text-shadow-pink-400'>rose1234@yahoo.com</a></p>
        <p className='text-gray-400 text-2xl mb-40'>📞 <a href='tel:+911234567890' className='text-black hover:text-pink-400'>+91 12345 67890</a></p>
      </motion.div>


    </div>
  );
}

export default Contacts;