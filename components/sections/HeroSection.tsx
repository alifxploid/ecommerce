"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
      
      <motion.div 
        className="container mx-auto max-w-5xl text-center relative z-10"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Badge */}
        <motion.div
          variants={fadeInUp}
          className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-8 font-inter"
        >
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse" />
          New marketplace experience
        </motion.div>

        {/* Main Heading with Typography Animation */}
        <motion.h1 
          variants={fadeInUp}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-gray-900 mb-8 leading-[0.9] tracking-tight"
        >
          <span className="font-inter font-extralight">Digital</span>
          <br />
          <span className="font-mono font-bold text-blue-600 tracking-tighter">
            Marketplace
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          variants={fadeInUp}
          className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-inter font-light"
        >
          Discover premium digital assets from world-class creators.
          <br className="hidden md:block" />
          <span className="text-gray-500">Templates, graphics, and more.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          variants={fadeInUp}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
        >
          <Button 
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 font-inter group"
          >
            Explore Products
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            variant="outline"
            size="lg"
            className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 rounded-xl font-medium text-lg font-inter"
          >
            Learn More
          </Button>
        </motion.div>

        {/* Minimal Stats */}
        <motion.div 
          variants={fadeInUp}
          className="grid grid-cols-3 gap-12 max-w-2xl mx-auto"
        >
          {[
            { number: "50K+", label: "Digital Assets" },
            { number: "25K+", label: "Happy Creators" },
            { number: "1M+", label: "Downloads" }
          ].map((stat) => (
            <motion.div 
              key={stat.label}
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl md:text-4xl font-mono font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-500 font-inter font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}