import React from 'react'
import { motion, scale } from 'framer-motion'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='h-[91.2vh] w-full bg-purple-300 relative overflow-hidden'>

      <div className='flex items-center flex-col justify-center h-[91.2vh]'>
        <motion.h1
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: -200 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}
          className='text-5xl md:text-7xl text-black text-center font-bold px-4'
        >
          Welcome to My Portfolio
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.1, transition: { duration: 0.8, ease: "easeInOut" } }}
          whileTap={{ scale: 0.95, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
          <Link to='/about' className='px-6 py-3 mr-1 bg-black text-white rounded-full text-lg font-semibold hover:bg-purple-600 transition duration-300'>
            Explore More
          </Link>
        </motion.div>

      </div>

      <motion.div className='absolute bottom-[10vh] right-[5vw]'
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}>

        <div className='border-2 border-black bg-black p-1 rotate-5 shadow-[0_0_25px_rgba(0,0,0,0.9)]'>

          <div className='border-4 w-64 p-10 -rotate-20' style={{boxShadow: "0 0 25px 2px rgba(75, 0, 130, 0.9)" ,backgroundColor: "violet" , borderColor: "violet"}}>

            <p className='text-black text-2xl  italic text-center'>
              "Do your work so well that people want to see it again and again, and bring others with them..."
            </p>

          </div>
        </div>

      </motion.div>

    </div>
  )
}

export default Home