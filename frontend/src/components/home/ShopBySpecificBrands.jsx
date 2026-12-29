import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useFilterStore } from '@/store/filterStore';
import { productsUrl } from '@/utils/urlUtils';

const BRANDS = [
  {
    name: 'Maddog',
    tagline: 'Illuminate The Ride',
    products: '45+ Products',
    image: '',
    params: { brand: 'Maddog' },
  },
  {
    name: 'Red Rooster',
    tagline: 'Performance Exhausts',
    products: '30+ Products',
    image: '',
    params: { search: 'Red Rooster' },
  },
  {
    name: 'FuelX Pro+',
    tagline: 'Ride Smarter',
    products: '20+ Products',
    image: '',
    params: { search: 'FuelX Pro+' },
  },
  {
    name: 'Vesrah',
    tagline: 'Stop With Confidence',
    products: '25+ Products',
    image: '',
    params: { search: 'Vesrah Brake pads' },
  },
  {
    name: 'BluArmor',
    tagline: 'Ride Cool',
    products: '15+ Products',
    image: '',
    params: { brand: 'BluArmor' },
  },
  {
    name: 'EJEAS',
    tagline: 'Stay Connected',
    products: '18+ Products',
    image: '',
    params: { brand: 'EJEAS Intercom' },
  },
];

const ShopBySpecificBrands = () => {
  const navigate = useNavigate();
  const clearFilters = useFilterStore((state) => state.clearFilters);

  const handleShop = useCallback(
    (brand) => {
      clearFilters();
      navigate(productsUrl(brand.params));
    },
    [clearFilters, navigate]
  );

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 bg-neutral-50 text-neutral-900 overflow-hidden">
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neutral-300/40 rounded-full filter blur-[140px]" />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-neutral-900 leading-none tracking-tight uppercase whitespace-nowrap">
            Shop by Official Brand
          </h2>
        </div>

        <div className="flex items-stretch gap-3 sm:gap-4 lg:gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 lg:overflow-visible lg:snap-none">
          {BRANDS.map((brand) => (
            <button
              key={brand.name}
              type="button"
              onClick={() => handleShop(brand)}
              className="
                group flex flex-none flex-col text-left
                w-[72%] min-w-[200px] max-w-[280px]
                sm:min-w-[220px] md:min-w-[200px]
                lg:flex-1 lg:min-w-0 lg:max-w-none
                snap-start rounded-2xl border border-neutral-200/80 bg-white
                p-4 sm:p-5 shadow-sm
                hover:border-red-200 hover:shadow-md transition-all duration-300
                focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2
              "
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-extrabold uppercase text-base sm:text-lg tracking-tight text-neutral-900 group-hover:text-red-600 transition-colors truncate">
                    {brand.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-1 truncate">{brand.tagline}</p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <ArrowUpRight size={14} />
                </span>
              </div>
              <span className="mt-3 text-[11px] font-mono uppercase tracking-wide text-neutral-400">
                {brand.products}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(ShopBySpecificBrands);