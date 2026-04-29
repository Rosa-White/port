import React from 'react';
import { motion } from "motion/react"

const Animation = () => {
  return (
    <div style={{overflow:'hidden'}} className='bg-amber-200 min-h-screen w-full'>
        <motion.div className='h-50 w-50 rounded-[50%] bg-blue-300' 
        //    initial={{
        //     x:0,
        //     y:0,
        //     scale:0
        //    }}
        //    animate={{
        //     scale:1.5,
        //     x:1285,
        //     y:481.5
        //    }}
        //    transition={{
        //     duration: 5,
        //     delay: 2,
        //     repeat: 3,
        //    }}

        drag
        dragConstraints={{
            top: -50,
            bottom: 550,
            right: 1350,
            left: -50,
        }}
        draggable
        ></motion.div>
    </div>
  );
}

export default Animation;
