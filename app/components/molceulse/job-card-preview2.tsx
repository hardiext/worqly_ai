import React from 'react';
import {motion } from 'framer-motion'

const JobCardPerview2 = () => {
  return (
    <motion.div
     initial={{ opacity: 0, y: 30, scale: 0.95 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{
    duration: 0.8,
    ease: "easeOut",
    type: "spring",
    stiffness: 80,
    damping: 12,
  }}
    className="bg-black border lg:absolute top-0 right-10 border-neutral-900/60 shadow-lg rounded-xl p-6 lg:max-w-[275px] mx-auto my-10 text-gray-100 abs">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center mr-3">
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="none" />
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zM15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
         
        <button className="flex items-center text-gray-400 hover:text-white">
          <span className="mr-1">Save</span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            ></path>
          </svg>
        </button>
      </div>
       <div className='flex items-center gap-2 mb-2'>
            <p className="font-semibold text-md">Dribbble</p>
            <p className="text-xs text-gray-400">18 days ago</p>
          </div>

      <h2 className="text-xl font-bold mb-5">Graphic Designer</h2>

      <div className="flex space-x-2 mb-8">
        <span className="bg-neutral-950 text-gray-200 text-xs px-2 py-1.5 rounded-md">
          Contract
        </span>
        <span className="bg-neutral-950 text-gray-200 text-xs px-2 py-1.5 rounded-md">
          Remote
        </span>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold">$85/hr</p>
          <p className="text-sm text-gray-400">San Francisco, CA</p>
        </div>
        <button className="bg-white text-gray-900 font-bold text-xs py-2 px-2 rounded-lg hover:bg-gray-200 transition duration-300">
          Apply now
        </button>
      </div>
    </motion.div>
  );
};

export default JobCardPerview2;