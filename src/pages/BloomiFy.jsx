import React from 'react';
import { motion } from "motion/react"

const BloomiFy = () => {
    return (
        <div className='h-full w-full flex items-center justify-center bg-[url("https://thumbs.dreamstime.com/b/vibrant-purple-flowers-blooming-soft-bokeh-background-warm-light-vibrant-purple-flowers-blooming-soft-bokeh-background-373762796.jpg")] bg-cover bg-center bg-no-repeat'>
            <div className='h-auto w-auto m-10 bg-gray-100'>
                <div className='flex w-full h-10 mt-3 justify-between items-center'>
                    <p className='text-3xl ml-4'>BloomFi</p>
                    <ul className='h-7 w-3xl flex justify-evenly text-2xl'>
                        <li>USD bloom</li>
                        <li>Business</li>
                        <li>Treasury</li>
                        <li>Developers</li>
                        <li>Join us</li>
                    </ul>
                    <motion.button className='cursor-pointer text-xl p-1 border-2 bg-black text-white border-black border-solid rounded-2xl h-fit w-fit mr-4'
                        whileHover={{
                            scale: 1.1,
                        }}
                        whileTap={{ scale: 0.9 }}
                    >launchBETA
                    </motion.button>
                </div>


                <motion.div className='text-center h-155 w-auto mr-4 mt-3 rounded-2xl ml-4 content-center object-cover bg-[url("https://static.vecteezy.com/system/resources/previews/033/282/319/non_2x/lavender-flowers-with-blurred-background-ai-generated-photo.jpg")]'
                    initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h1 className='text-5xl'>Where Money Grows</h1>
                    <p className='text-2xl m-3'>A programmable, utility-driven stable token designed for native value accrual and seamless integration into DeFi</p>
                    <motion.button className='cursor-pointer text-xl p-2 border-2 border-black text-white bg-black border-solid rounded-2xl h-fit w-fit m-1.5'
                        whileHover={{
                            scale: 1.1,
                        }}
                        whileTap={{ scale: 0.9 }}
                    >Try it now!
                    </motion.button>
                </motion.div>


                <div className='flex w-full h-60 items-center'>
                    <div className='w-6/12 mt-3'>
                        <h2 className="text-3xl ml-7">
                            What is USD Bloom?
                        </h2>
                        <motion.button className="cursor-pointer bg-indigo-600 text-white p-2.5 rounded-2xl ml-7 mt-3"
                            whileHover={{
                                scale: 1.1,
                            }}
                            whileTap={{ scale: 0.9 }}
                        >
                            Explore now
                        </motion.button>
                    </div>
                    <div className='w-6/12 mt-5'>
                        <p className="text-gray-700 text-2xl mr-4">
                            USD Bloom is a yield-bearing stablecoin that helps your capital grow while staying pegged to the U.S. dollar.
                        </p>
                    </div>
                </div>


                <div className='flex w-full h-70'>
                    <motion.div className='cursor-pointer bg-[url("https://thumb.photo-ac.com/ec/ec6d1c78f24cc354f12d1de10df66a79_t.jpeg")] bg-cover bg-center bg-no-repeat p-2.5 rounded-2xl ml-4 mt-3'
                        initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
                        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <h3 className='text-3xl'>Capital that grows</h3>
                        <p className='mt-34 text-xl'>Earn passive income as your stablecoins are deployed into high-performing DeFi protocols.</p>
                    </motion.div>
                    <motion.div className='cursor-pointer bg-gray-900 text-white p-2.5 w-150 rounded-2xl ml-4 mt-3'
                        initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
                        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <h3 className='text-3xl'>Always liquid,always stable</h3>
                        <p className='mt-34 text-xl'>Stay fully dollar-pegged with instant access to your funds - no lockups or delays.</p>
                    </motion.div>
                    <motion.div className='cursor-pointer bg-gray-900 text-white p-2.5 w-150 rounded-2xl ml-4 mt-3 mr-4'
                        initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
                        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <h3 className='text-3xl'>100% hands-free</h3>
                        <p className='mt-34 text-xl'>No need to manage strategies manually. USD Bloom works in the background for you.</p>
                    </motion.div>
                </div>


                <div className='flex justify-between w-auto h-170 ml-7 mr-4 mt-12 mb-3'>
                    <div className='w-165 h-160'>
                        <h7 className='mt-7'>USD bloom in action</h7>
                        <h2 className='font-semibold text-5xl mt-1.5'>Use cases</h2>
                        <p className='mt-2.5 text-xl mr-20'>USD bloom offers a variety of use casses for developers,businesses and treasuries seeking secure and profitable stablecoin integrations</p>
                    </div>
                    <motion.div className='w-165 mt-3 rounded-3xl mb-4 h-160 bg-white'
                        initial={{ opacity: 0, scale: 0.9}}
                        whileInView={{ opacity: 1, scale: 1}}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        viewport={{ once: true}}
                    >
                        <h2 className='font-semibold text-5xl mt-4 ml-7'>Business</h2>
                        <p className='ml-7 text-xl mt-3 mr-20'>Boost user engagement by offering USD bloom, a secure fiat-backed stablecoin with high yeilds, allowing your customers to earn effotlessly on your platform.</p>
                        <motion.p className='cursor-pointer ml-7 mt-2'
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <i class="ri-arrow-right-fill"></i> Learn More
                        </motion.p>
                        <img className='h-100 w-165' src='https://media.istockphoto.com/id/1014080416/vector/bank-building-isolated-on-white-background-in-line-art-style-simple-vector-illustration-flat.jpg?s=612x612&w=0&k=20&c=lY-GIzfJKqDFY_NaAKLKkt6tQY7UKhzrWlFvqo5steI='></img>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default BloomiFy;
