"use client";

import { FileImage, Video, Music, FileText, Palette } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  {
    id: 1,
    name: "Templates",
    description: "Web & presentation designs",
    icon: FileText,
    count: "8.2K",
    gradient: "from-blue-500 to-blue-600"
  },
  {
    id: 2,
    name: "Graphics",
    description: "Logos & illustrations",
    icon: Palette,
    count: "12.5K",
    gradient: "from-purple-500 to-purple-600"
  },
  {
    id: 3,
    name: "Fonts",
    description: "Typography collections",
    icon: FileText,
    count: "3.1K",
    gradient: "from-indigo-500 to-indigo-600"
  },
  {
    id: 4,
    name: "Audio",
    description: "Music & sound effects",
    icon: Music,
    count: "5.8K",
    gradient: "from-cyan-500 to-cyan-600"
  },
  {
    id: 5,
    name: "Video",
    description: "Motion graphics",
    icon: Video,
    count: "4.2K",
    gradient: "from-teal-500 to-teal-600"
  },
  {
    id: 6,
    name: "Photography",
    description: "Stock images",
    icon: FileImage,
    count: "15.6K",
    gradient: "from-emerald-500 to-emerald-600"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CategoriesGrid() {
  return (
    <section className="py-24 px-6 bg-gray-50/50">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4 font-inter">
            Explore Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-inter">
            Discover premium digital assets crafted by talented creators worldwide
          </p>
        </motion.div>

        {/* Categories Grid - 2x3 Layout */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.id}
                variants={itemVariants}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl p-8 border border-gray-200/50 hover:border-gray-300/50 transition-all duration-300 hover:shadow-xl hover:shadow-gray-100/50">
                  {/* Icon with Gradient */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 font-inter group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4 font-inter font-light leading-relaxed">
                    {category.description}
                  </p>
                  
                  {/* Count with Mono Font */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-bold text-gray-500">
                      {category.count}
                    </span>
                    <span className="text-xs text-gray-400 font-inter">
                      items
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}