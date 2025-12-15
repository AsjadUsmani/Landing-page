import { motion } from "framer-motion";

const CallToAction = ({ heroButtonVariants }) => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <motion.div
                    className="p-10 md:p-16 bg-linear-to-r from-indigo-800 to-purple-900 rounded-3xl text-center shadow-2xl"
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        Ready to launch your store?
                    </h3>
                    <p className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto">
                        Join thousands of successful vendors who trust BBStore for their global e-commerce operations.
                    </p>
                    <motion.a
                        href="#"
                        className="inline-flex items-center px-10 py-4 text-xl bg-white text-indigo-700 font-bold rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                        variants={heroButtonVariants}
                        whileHover="hover"
                        whileTap="tap"
                    >
                        Start Selling Today
                    </motion.a>
                </motion.div>
            </div>
        </section>
    )
}

export default CallToAction
