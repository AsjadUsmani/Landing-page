import { ArrowRight } from 'lucide-react';
import {motion} from "framer-motion";

const HeroSection = ({heroButtonVariants}) => (
  <section className="relative pt-40 pb-20 md:pt-64 md:pb-32 min-h-screen flex items-center justify-center text-center overflow-hidden">
    {/* Animated Background Blob  */}
    <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.2 }}
        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
        className="absolute top-0 left-0 w-full h-full bg-indigo-900/50 rounded-full blur-3xl opacity-20"
        style={{ width: '120vw', height: '120vh', transform: 'translate(-50%, -50%)' }}
    />
    
    <div className="container mx-auto z-10 px-4">
      <motion.h2
        className="text-5xl sm:text-7xl font-extrabold text-white leading-tight mb-4 tracking-tighter"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Shop Smarter. Sell Faster.
      </motion.h2>
      <motion.p
        className="text-xl sm:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        The next-generation platform for effortless e-commerce, connecting millions of buyers and sellers globally.
      </motion.p>
      <motion.div
        className="flex justify-center space-x-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <motion.a
          href="#"
          className="px-8 py-4 text-lg bg-indigo-600 text-white font-bold rounded-xl shadow-2xl shadow-indigo-500/50 hover:bg-indigo-700 transition-colors flex items-center"
          variants={heroButtonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
        </motion.a>
        <motion.a
          href="#"
          className="px-8 py-4 text-lg border border-gray-600 text-white font-semibold rounded-xl hover:border-indigo-400 hover:text-indigo-400 transition-colors"
          variants={heroButtonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          View Demo
        </motion.a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection