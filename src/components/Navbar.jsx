import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';

const Navbar = ({headerVariants, heroButtonVariants}) => {
    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 p-4 backdrop-blur-md bg-gray-900/80 shadow-lg"
            variants={headerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="container mx-auto flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
                <motion.h1
                    className="text-3xl font-extrabold text-indigo-400 tracking-tight cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    BBStore
                </motion.h1>
                <nav className="hidden md:flex space-x-8 text-lg font-medium">
                    {['Features', 'Pricing', 'Vendors', 'Support'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-gray-300 hover:text-indigo-400 transition-colors duration-200"
                        >
                            {item}
                        </a>
                    ))}
                </nav>
                <div className="md:hidden">
                    <Menu className="w-6 h-6 text-gray-300 cursor-pointer hover:text-indigo-400" />
                </div>
                <motion.button
                    className="hidden md:block px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold shadow-xl hover:bg-indigo-700 transition-colors"
                    variants={heroButtonVariants}
                    whileHover="hover"
                    whileTap="tap"
                >
                    Sign In
                </motion.button>
            </div>
        </motion.header>
    );
}

export default Navbar
