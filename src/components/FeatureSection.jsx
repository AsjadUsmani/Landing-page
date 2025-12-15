import React from 'react'
import { motion } from "framer-motion";
import { ShoppingCart, Package, Users, BarChart } from 'lucide-react';
import FeatureCard from './FeatureCard';

const FeatureSection = ({featureVariants}) => {
    const features = [
        { icon: ShoppingCart, title: "Instant Checkout", description: "Lightning-fast, secure payment processing for a seamless buying experience." },
        { icon: Package, title: "Global Shipping", description: "Reliable delivery network covering 100+ countries with real-time tracking." },
        { icon: Users, title: "Personalized Feed", description: "AI-driven product recommendations tailored to your unique shopping habits." },
        { icon: BarChart, title: "Sales Analytics", description: "In-depth dashboard for vendors to track performance and inventory easily." },
    ];
    return (
        <section id="features" className="py-20 md:py-32 bg-gray-900 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <motion.h2
                    className="text-4xl sm:text-5xl font-extrabold text-white text-center mb-6"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Built for the Future of Commerce
                </motion.h2>
                <motion.p
                    className="text-xl text-gray-400 text-center mb-16 max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Experience unparalleled speed, security, and scalability for your business, whether you're buying or selling.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} index={index} featureVariants={featureVariants} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeatureSection
