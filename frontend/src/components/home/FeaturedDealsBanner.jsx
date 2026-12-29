import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { productsUrl } from '@/utils/urlUtils';

const FeaturedDealsBanner = () => {
  const finalBlastProducts = [
    { name: 'STUDDS Thunder Black' },
    { name: 'Royal Enfield SUM GUARD FOR HIMALAYAN 450' },
    { name: 'Bark Buster Metal HandGuard(Black) - HAND PROTECTOR for universal motorycles HD33B' },
    { name: 'MADDOG Alpha Combo Aux Light 80 Watts' },
    { name: 'MODERN TECH YAMAHA XSR 155 HEAD LIGHT GRILL' },
    { name: 'Pro Taper Sport Bike handle Grip' },
  ];

  const dealProducts = finalBlastProducts.flatMap((displayProduct) => {
    const product = products.find((p) => p.name === displayProduct.name);
    return product ? [{ ...product, ...displayProduct }] : [];
  });

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden border-y border-gray-100">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #e63946 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {dealProducts.map((product, idx) => (
            <motion.div
              key={`${product.id}-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.07, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="h-full"
            >
              <ProductCard product={product} size="lg" />
            </motion.div>
          ))}
        </div>

        <div className="md:hidden mt-6">
          <Link to={productsUrl({ filter: 'deals' })} className="block">
            <button className="btn-primary-yellow w-full inline-flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs py-4 rounded-full transition-colors duration-300 group">
              View All Deals
              <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDealsBanner;