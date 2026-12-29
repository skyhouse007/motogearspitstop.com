import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Tag } from 'lucide-react';
import { useFilterStore } from '@/store/filterStore';
import { productsUrl } from '@/utils/urlUtils';

const CATEGORIES = [
  {
    id: 'helmets',
    name: 'Helmets',
    tagline: 'Head Protection',
    count: '120+ Products',
    image: '/images/categories/helmets.jpg',
    params: { subcategory: 'Helmets' },
  },
  {
    id: 'jackets',
    name: 'Jackets',
    tagline: 'Ride in Style',
    count: '80+ Products',
    image: '/images/categories/jackets.jpg',
    params: { subcategory: 'Jackets' },
  },
  {
    id: 'gloves',
    name: 'Gloves',
    tagline: 'Ultimate Grip',
    count: '65+ Products',
    image: '/images/categories/gloves.jpg',
    params: { subcategory: 'Gloves' },
  },
  {
    id: 'boots',
    name: 'Boots',
    tagline: 'Step With Power',
    count: '45+ Products',
    image: '/images/categories/boots.jpg',
    params: { subcategory: 'Boots' },
  },
  {
    id: 'touring',
    name: 'Touring',
    tagline: 'Go The Distance',
    count: '90+ Products',
    image: '/images/categories/touring.jpg',
    params: { category: 'Touring' },
  },
  {
    id: 'bike-accessories',
    name: 'Bike Accessories',
    tagline: 'Complete Your Ride',
    count: '150+ Products',
    image: '/images/categories/bike-accessories.jpg',
    params: { category: 'Bike Accessories' },
  },
];

const CategoryCard = ({ category, index, onClick }) => {
  const { name, image } = category;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="
        group flex flex-none flex-col
        w-[52%] min-w-[200px] max-w-[280px]
        sm:min-w-[220px] md:min-w-[240px] md:max-w-[300px]
        lg:flex-1 lg:min-w-[200px] lg:max-w-[320px]
        snap-start cursor-pointer
        focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 rounded-lg
      "
    >
      <div className="relative w-full h-[188px] sm:h-[208px] md:h-[228px] lg:h-[240px] flex items-center justify-center shrink-0 bg-transparent">
        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="max-h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-300" aria-hidden>
            <Tag size={36} strokeWidth={1.5} />
          </div>
        )}
      </div>
      <span className="mt-3 sm:mt-4 h-11 sm:h-12 flex items-center justify-center w-full text-center text-base sm:text-lg font-semibold text-gray-900 group-hover:text-red-600 transition-colors leading-tight px-1">
        {name}
      </span>
    </motion.button>
  );
};

const CategoryShowcase = () => {
  const navigate = useNavigate();
  const clearFilters = useFilterStore((state) => state.clearFilters);

  const handleCategoryClick = (category) => {
    clearFilters();
    navigate(productsUrl(category.params));
  };

  const handleViewAllClick = () => {
    clearFilters();
    navigate('/products');
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #e63946 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 sm:mb-12 gap-4 md:gap-6"
        >
          <div className="max-w-2xl">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-none tracking-tight uppercase whitespace-nowrap"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Shop by Category
            </h2>
          </div>

          <button
            onClick={handleViewAllClick}
            className="hidden md:inline-flex items-center gap-2 group text-gray-900 hover:text-white bg-transparent hover:bg-red-600 border-2 border-gray-900 hover:border-red-600 font-bold uppercase tracking-widest text-xs lg:text-sm px-6 py-3.5 rounded-full transition-all duration-300"
          >
            View All Categories
            <ArrowUpRight
              size={16}
              className="group-hover:rotate-45 transition-transform duration-300"
            />
          </button>
        </motion.div>

        <div className="flex items-stretch gap-4 sm:gap-5 lg:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 lg:overflow-visible lg:snap-none">
          {CATEGORIES.map((cat, idx) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              index={idx}
              onClick={() => handleCategoryClick(cat)}
            />
          ))}
        </div>

        <div className="md:hidden mt-8">
          <button
            onClick={handleViewAllClick}
            className="btn-primary-yellow w-full inline-flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs py-4 rounded-full transition-all duration-300 group"
          >
            View All Categories
            <ArrowUpRight
              size={16}
              className="group-hover:rotate-45 transition-transform duration-300"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;