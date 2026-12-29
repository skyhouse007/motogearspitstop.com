import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { productUrl } from '@/utils/urlUtils';
import { getProductImage, handleProductImageError } from '@/utils/imageUtils';
import { productImageAlt } from '@/utils/imageSeo';

const formatPrice = (amount) =>
  `Rs. ${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const sizeStyles = {
  default: {
    shell: 'rounded-2xl',
    image: 'aspect-square sm:aspect-[4/3]',
    body: 'p-3 sm:p-4 pt-3.5 sm:pt-4',
    brand: 'text-[13px] sm:text-sm',
    title: 'text-[14px] sm:text-[15px] min-h-[2.75rem] sm:min-h-[3rem]',
    price: 'text-base sm:text-lg',
    strike: 'text-sm',
  },
  lg: {
    shell: 'rounded-2xl sm:rounded-3xl',
    image: 'aspect-square',
    body: 'p-4 sm:p-5 pt-4 sm:pt-5',
    brand: 'text-sm sm:text-[15px]',
    title: 'text-[15px] sm:text-base min-h-[3rem] sm:min-h-[3.25rem]',
    price: 'text-lg sm:text-xl',
    strike: 'text-sm sm:text-base',
  },
};

const ProductCard = ({
  product,
  isNew = false,
  showDiscountBadge = true,
  size = 'default',
  className = '',
}) => {
  const s = sizeStyles[size] ?? sizeStyles.default;
  const productImage = getProductImage(product);

  const originalPrice =
    product.discount > 0 ? Math.round(product.price / (1 - product.discount / 100)) : null;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className={`group relative bg-white overflow-hidden flex flex-col border border-gray-100 hover:border-red-200 hover:shadow-xl hover:shadow-red-600/10 transition-all duration-500 h-full ${s.shell} ${className}`}
    >
      <Link to={productUrl(product)} className="flex flex-col h-full">
        <div className={`relative overflow-hidden bg-gray-50 ${s.image}`}>
          <img
            src={productImage}
            alt={product.imageAlt || productImageAlt(product)}
            loading="lazy"
            onError={(event) => handleProductImageError(event, product)}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
          />

          {isNew ? (
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
              <span className="inline-block bg-emerald-600 text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full shadow-md lowercase tracking-wide">
                new
              </span>
            </div>
          ) : showDiscountBadge && product.discount > 0 ? (
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 bg-red-600 text-white text-[10px] sm:text-xs font-black px-2 sm:px-2.5 py-1 rounded-full shadow-lg shadow-red-600/30">
              {product.discount}% OFF
            </div>
          ) : null}

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        <div className={`${s.body} flex flex-col flex-1 font-poppins text-left`}>
          {product.brand ? (
            <span className={`${s.brand} font-semibold uppercase text-neutral-500 tracking-wide truncate`}>
              {product.brand}
            </span>
          ) : null}

          <h3
            className={`${s.title} font-normal text-neutral-800 leading-snug line-clamp-2 mt-1.5`}
            title={product.name}
          >
            {product.name}
          </h3>

          <div className="mt-auto pt-2 sm:pt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={`${s.price} font-bold text-neutral-900 tabular-nums`}>
              {formatPrice(product.price)}
            </span>
            {originalPrice ? (
              <span className={`${s.strike} text-neutral-400 line-through tabular-nums font-normal`}>
                {formatPrice(originalPrice)}
              </span>
            ) : null}
          </div>
        </div>
      </Link>

      <div className="h-[2px] w-full bg-gray-100 overflow-hidden">
        <div className="h-full w-0 group-hover:w-full bg-red-600 transition-all duration-700 ease-out" />
      </div>
    </motion.div>
  );
};

export default React.memo(ProductCard);