import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { productsUrl } from '@/utils/urlUtils';

const NewArrivals = () => {
  const newArrivalProducts = [
    { name: 'Royal Enfield SUM GUARD FOR HIMALAYAN 450' },
    { name: 'MADDOG Alpha Combo Aux Light 80 Watts' },
    { name: 'Cardo Packtalk Special Edition Intercom (PTN00010)' },
    { name: 'BMW R1300 GS Top Box & Pannier Set' },
  ];

  const newProducts = newArrivalProducts.flatMap((displayProduct) => {
    const product = products.find((p) => p.name === displayProduct.name);
    return product ? [{ ...product, ...displayProduct, isNew: true }] : [];
  });

  return (
    <section className="relative py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden border-y border-gray-100">
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #dc2626 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 lg:mb-12"
        >
          <div>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-none tracking-tight uppercase"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              New{' '}
              <span className="relative inline-block">
                <span className="text-red-600">Arrivals</span>
                <motion.span
                  className="absolute inset-x-0 bottom-1 h-2 bg-red-500/25"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  style={{ originX: 0 }}
                />
              </span>
            </h2>
          </div>

          <Link to={productsUrl({ filter: 'new' })} className="hidden md:block">
            <button className="inline-flex items-center gap-2 group text-gray-900 hover:text-white bg-transparent hover:bg-red-600 border-2 border-gray-900 hover:border-red-600 font-bold uppercase tracking-widest text-xs lg:text-sm px-6 py-3 rounded-full transition-all duration-300">
              View All
              <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {newProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="h-full"
            >
              <ProductCard product={product} isNew showDiscountBadge={false} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Link to={productsUrl({ filter: 'new' })} className="block">
            <button className="btn-primary-yellow w-full inline-flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs py-4 rounded-full transition-colors duration-300 group">
              View All New Arrivals
              <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;