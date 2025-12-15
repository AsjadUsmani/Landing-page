import React from 'react'
import {motion} from "framer-motion";

const FeatureCard = ({ icon: Icon, title, description, index, featureVariants }) => {
  return (
    <motion.div
    className="p-8 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 hover:border-indigo-500 transition-all duration-300 h-full flex flex-col"
    custom={index}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.5 }}
    variants={featureVariants}
    whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.25)' }}
  >
    <div className="p-3 mb-4 bg-indigo-500 rounded-full w-fit">
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 grow">{description}</p>
  </motion.div>
  )
}

export default FeatureCard
