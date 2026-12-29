import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { productsUrl } from '@/utils/urlUtils';
import shopByBikeBrandImages from '@/data/shopByBikeBrandImages.json';

const COLLECTIONS = [
  {
    title: 'ADVENTURE',
    subtitle: 'Touring Essentials',
    description: 'Gear up for the long haul.',
    bikeKey: 'BMW',
    items: '240+',
    tag: 'Bestseller',
    tagColor: 'bg-emerald-600',
    link: productsUrl({ category: 'Touring' }),
  },
  {
    title: 'URBAN',
    subtitle: 'Street Style',
    description: 'City-ready essentials.',
    bikeKey: 'YAMAHA',
    items: '150+',
    tag: 'Trending',
    tagColor: 'bg-red-600',
    link: productsUrl({ category: 'Riding Gear' }),
  },
  {
    title: 'RACING',
    subtitle: 'Track Ready',
    description: 'Race-bred performance.',
    bikeKey: 'DUCATI',
    items: '85+',
    tag: 'Pro Series',
    tagColor: 'bg-amber-600',
    link: productsUrl({ category: 'Performance Parts' }),
  },
  {
    title: 'OFF-ROAD',
    subtitle: 'Dirt & Enduro',
    description: 'Built for the wild.',
    bikeKey: 'KTM',
    items: '120+',
    tag: 'New Drop',
    tagColor: 'bg-red-600',
    link: productsUrl({ category: 'Bike Accessories' }),
  },
];

const FeaturedCollections = () => {
  return (
    <section className="relative py-14 sm:py-16 lg:py-24 bg-gradient-to-b from-slate-50 via-white to-red-50/30 text-slate-900 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-80" />
      <div className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-80" />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 lg:mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-2 sm:mb-3">
              <div className="h-[2px] w-8 sm:w-12 bg-red-600" />
              <span className="inline-flex items-center gap-1.5 text-red-600 font-mono text-[10px] sm:text-xs tracking-[0.25em] uppercase font-black">
                Handpicked
              </span>
            </div>

            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-none tracking-tight uppercase"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Curated{' '}
              <span className="relative inline-block">
                <span className="text-red-600">Collections</span>
                <motion.span
                  className="absolute inset-x-0 bottom-1 h-2.5 bg-red-600/20"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  style={{ originX: 0 }}
                />
              </span>
            </h2>

            <p className="text-slate-600 font-medium text-sm sm:text-base mt-3 max-w-md">
              Four collections. Every ride. Every mood. All in one place.
            </p>
          </div>

          <Link to="/products" className="hidden md:block">
            <button className="inline-flex items-center gap-2 group text-white bg-red-600 hover:bg-red-700 border-2 border-red-600 hover:border-red-700 font-bold uppercase tracking-widest text-xs lg:text-sm px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-red-600/25 active:scale-95">
              View All
              <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </Link>
        </motion.div>

        <div className="flex items-stretch gap-3 sm:gap-4 lg:gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 lg:overflow-visible lg:snap-none">
          {COLLECTIONS.map((col, idx) => {
            const bikeImg = shopByBikeBrandImages[col.bikeKey] || '';
            return (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                delay: idx * 0.08,
                duration: 0.5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              whileHover={{ y: -4 }}
              className="
                relative group overflow-hidden flex-none snap-start
                w-[78%] min-w-[240px] max-w-[320px]
                sm:min-w-[260px] sm:max-w-[340px]
                lg:flex-1 lg:min-w-0 lg:max-w-none
                h-[260px] sm:h-[300px] lg:h-[320px]
                rounded-2xl lg:rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/60
                hover:border-red-600/60 transition-colors duration-300
              "
            >
              <Link to={col.link} className="block w-full h-full relative bg-white">
                {bikeImg ? (
                  <img
                    src={bikeImg}
                    alt={`${col.title} — ${col.bikeKey}`}
                    loading="lazy"
                    className="absolute inset-x-0 top-0 h-[58%] sm:h-[60%] w-full object-contain object-bottom px-2 pt-3 transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-x-0 top-0 h-[58%] bg-slate-100" />
                )}

                <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 z-10">
                  <div
                    className={`inline-flex items-center gap-1.5 ${col.tagColor} text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg`}
                  >
                    {col.tag}
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10">
                  <span className="text-red-400 font-mono text-[9px] sm:text-[10px] uppercase font-bold tracking-widest block mb-1">
                    {col.subtitle}
                  </span>
                  <h3
                    className="text-white font-black uppercase leading-none tracking-tight text-3xl sm:text-4xl lg:text-[2.5rem] mb-2"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {col.title}
                  </h3>
                  <p className="text-slate-300 text-xs mb-3 line-clamp-1">{col.description}</p>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/20">
                    <span className="text-slate-300 text-[10px] sm:text-xs font-medium">
                      {col.items} Products
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-white">
                      Shop
                      <ArrowUpRight size={12} className="text-red-400" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
            );
          })}
        </div>

        <div className="md:hidden mt-6">
          <Link to="/products" className="block">
            <button className="w-full inline-flex items-center justify-center gap-2 text-white bg-red-600 hover:bg-red-700 font-bold uppercase tracking-widest text-xs py-4 rounded-full transition-colors duration-300 group shadow-lg shadow-red-600/30">
              View All Collections
              <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;