import React from 'react'
import portfolio from '../assets/portfolio.png'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <div className='h-[91.2vh] w-full bg-purple-300 relative overflow-hidden text-black flex items-center justify-center flex-col'>
      {/* <motion.h1
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}
        className='text-7xl text-center mb-4 pt-6'>About</motion.h1> */}
      <div className='flex flex-row justify-evenly w-full items-center px-4'>
      <motion.p
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}
        className='text-2xl mt-6 w-1/2 text-center'>
        My name is Iniya Bansal. I am currently a 2<sup>nd</sup> year diploma student at Chandigarh College of Engineering and Technology in
        Computer Science Course. I have a strong interest in programming and software development. Although I am at the early stage of my technical
        journey, I am eager to learn new things and build projects. My goal is to pursue a career in the gaming industry as a game
        programmer and beta tester. I am interested in understanding game mechanics, identifying bugs, and improving user experience. In the future, I would also
        like to specialize in animation programming and contribute in development of games.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}>
        <img src={portfolio} className='w-64 h-64 mt-6 rounded-[30px] border-4 ml-2 object-cover object-center border-black' />
      </motion.div>
      </div>
    </div>
  )
}

export default About
