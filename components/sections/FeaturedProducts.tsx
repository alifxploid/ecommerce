"use client";

import { Star, Heart } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface Product {
  id: number;
  title: string;
  creator: string;
  price: number;
  originalPrice?: number;
  rating: number;
  downloads: string;
  category: string;
  image: string;
}

const featuredProducts: Product[] = [
  {
    id: 1,
    title: "Modern Business Card Template Pack",
    creator: "DesignStudio Pro",
    price: 24,
    originalPrice: 45,
    rating: 4.9,
    downloads: "12.5K",
    category: "Graphics",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20business%20card%20template%20professional%20clean%20design&image_size=square_hd"
  },
  {
    id: 2,
    title: "Minimalist Website UI Kit",
    creator: "UIDesigner",
    price: 39,
    rating: 4.8,
    downloads: "8.2K",
    category: "Templates",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20website%20ui%20kit%20clean%20modern%20interface&image_size=square_hd"
  },
  {
    id: 3,
    title: "Corporate Presentation Template",
    creator: "SlidesMaster",
    price: 29,
    originalPrice: 49,
    rating: 4.7,
    downloads: "15.3K",
    category: "Templates",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=corporate%20presentation%20template%20professional%20business%20slides&image_size=square_hd"
  },
  {
    id: 4,
    title: "Logo Design Collection",
    creator: "BrandCraft",
    price: 19,
    rating: 4.9,
    downloads: "22.1K",
    category: "Graphics",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=logo%20design%20collection%20modern%20brand%20identity%20pack&image_size=square_hd"
  },
  {
    id: 5,
    title: "Social Media Templates Bundle",
    creator: "SocialDesign",
    price: 34,
    originalPrice: 59,
    rating: 4.6,
    downloads: "9.8K",
    category: "Graphics",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=social%20media%20templates%20bundle%20instagram%20facebook%20posts&image_size=square_hd"
  },
  {
    id: 6,
    title: "Premium Font Collection",
    creator: "TypeFoundry",
    price: 49,
    rating: 4.8,
    downloads: "6.4K",
    category: "Fonts",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20font%20collection%20typography%20modern%20typeface&image_size=square_hd"
  },
  {
    id: 7,
    title: "Motion Graphics Pack",
    creator: "AnimationPro",
    price: 59,
    originalPrice: 89,
    rating: 4.9,
    downloads: "4.7K",
    category: "Video",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=motion%20graphics%20pack%20animation%20video%20effects&image_size=square_hd"
  },
  {
    id: 8,
    title: "Stock Photo Bundle",
    creator: "PhotoStock",
    price: 25,
    rating: 4.7,
    downloads: "18.9K",
    category: "Photography",
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=stock%20photo%20bundle%20professional%20business%20lifestyle&image_size=square_hd"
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
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function FeaturedProducts() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 font-inter">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-inter font-light">
            Handpicked premium digital assets from our top-rated creators
          </p>
        </motion.div>

        {/* Products Grid - 2x4 Layout */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {featuredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                y: -12,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden border border-gray-200/50 hover:border-gray-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-gray-100/50">
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={400}
                    height={280}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-sm text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium font-inter">
                      {product.category}
                    </span>
                  </div>
                  
                  {/* Wishlist Button */}
                  <motion.button
                    className="absolute top-4 right-4 w-8 h-8 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Heart className="h-4 w-4 text-gray-600" />
                  </motion.button>
                </div>
                
                {/* Product Info */}
                <div className="p-6">
                  {/* Title */}
                  <h3 className="font-semibold text-gray-900 mb-2 text-base leading-tight font-inter group-hover:text-blue-600 transition-colors">
                    {product.title}
                  </h3>
                  
                  {/* Creator */}
                  <p className="text-sm text-gray-500 mb-4 font-inter">
                    by {product.creator}
                  </p>
                  
                  {/* Rating & Downloads */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 font-medium font-mono">{product.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500 font-mono">{product.downloads}</span>
                  </div>
                  
                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-gray-900 font-mono">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through font-mono">${product.originalPrice}</span>
                      )}
                    </div>
                    <Button 
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 font-inter"
                    >
                      View
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}