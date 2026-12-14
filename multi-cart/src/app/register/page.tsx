/* eslint-disable react-hooks/rules-of-hooks */
'use client'

import React, { useState } from 'react'
import {AnimatePresence, motion} from "motion/react"
import { User, Store, Shield } from "lucide-react"
import { TbPlayerTrackNext } from "react-icons/tb"

const page = () => {

    const [step, setStep] = useState<1 | 2>(1)

    return (
        <div className='min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-900 text-white p-6'>
            <AnimatePresence mode='wait'>
                {step == 1 && <motion.div initial={{opacity: 0, y: 40}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: -40}} transition={{duration: 0.5}}
                className='w-full max-w-lg text-center bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-10 border border-white/20'>
                    <h1 className='text-4xl font-bold mb-4 text-blue-400'>Welcome to MultiCart</h1>
                    <p className='text-gray-300 mb-6'>Register with one of the following account types:</p>
                    <div className='grid grid-cols-3 gap-4 mb-6'>
                        {
                            [
                                { label: "User", icon: User, value: "user" },
                                { label: "Vendor", icon: Store, value: "vendor" },
                                { label: "Admin", icon: Shield, value: "admin" },
                            ].map((item) => {
                                const Icon = item.icon

                                return (
                                    <motion.div key={item.value} whileHover={{scale: 1.1}} whileTap={{scale: 0.95}}
                                    className='p-4 bg-white/5 hover:bg-white/20 cursor-pointer rounded-xl border border-white/3 shadow-lg flex flex-col items-center transition'
                                    >
                                        <Icon size={28}/>
                                        <span className='text-sm font-medium mt-3'>{item.label}</span>
                                    </motion.div>
                                )
                            })
                        }
                    </div>

                    <motion.button whileHover={{scale: 1.1}} whileTap={{scale: 0.95}} onClick={() => setStep(2)}
                    className='mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium flex items-center justify-center gap-2 w-full uppercase'
                    >
                        next<TbPlayerTrackNext/>
                    </motion.button>
                </motion.div>}
                {step == 2 && 
                <motion.div className='w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20'>

                </motion.div>}
            </AnimatePresence>
            
        </div>
    )
}

export default page