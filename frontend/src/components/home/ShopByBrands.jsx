import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { useFilterStore } from '@/store/filterStore';
import { productsUrl } from '@/utils/urlUtils';
import shopByBikeBrandImages from '@/data/shopByBikeBrandImages.json';

const BIKE_BRAND_NAMES = [
  'KTM',
  'BMW',
  'YAMAHA',
  'ROYAL ENFIELD',
  'DUCATI',
  'HONDA',
  'KAWASAKI',
  'HERO',
  'TVS',
  'TRIUMPH',
  'BAJAJ',
  'ATHER',
  'APRILIA',
  'HARLEY DAVIDSON',
];

const ShopByBrands = () => {
  const navigate = useNavigate();
  const { clearFilters } = useFilterStore();
  const bikeScrollRef = useRef(null);
  const bikeBrands = BIKE_BRAND_NAMES.map((name) => ({
    name,
    img: shopByBikeBrandImages[name] || '',
  }));

  const brandLogos = [
    { name: 'Studds', img: '' },
    { name: 'Axor', img: '' },
    { name: 'SMK', img: '' },
    { name: 'MT Helmets', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/33ec969b-aca9-4dde-92a3-620a5e60d3c9_hKhgAWPjX.png' },
    { name: 'Barkbusters', img: '' },
    { name: 'Cardo', img: '' },
    { name: 'Maddog', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/32cb2a46-cc20-45a1-97d6-cc5b98242aac_vUCS2T5Ss5.png' },
    { name: 'Moto Torque', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/37f407a3-4819-4922-af76-de9cacde20eb_fj2mwiUbL4.png' },
    { name: 'Moto Care', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/c59e7d4e-3bec-472c-84b9-31980895cdcd_056uC2T_J3.png' },
    { name: 'LGP', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/4322a859-cd04-4837-a542-47fdbfb64f47_nWkquhUQPx.png' },
    { name: 'Pro Taper', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/4e675654-27e6-4d56-b7f1-0c38fe05e96a_rjtMueOp7f.png' },
    { name: 'Jawa', img: '' },
   
    { name: 'Ngage', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/20356d1f-19c4-42bc-907f-b2d1ad8bcb43_CheR-QWjlj.png' },
    { name: 'BMC', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/1d71613b-c70a-4dd3-824f-a90a7a295af8_lSh_QRKFAC.png' },
    { name: 'Rolon', img: '' },
    { name: 'Vesrah', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/9ae0357e-ac3b-47bc-9f54-e3acc466042f_iXp9gDVxQ.png' },
    { name: 'BluArmor', img: '' },
    { name: 'EJEAS Intercom', img: '' },
    { name: 'Red Rooster', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/6db1eae5-b10f-4539-8ee8-95b22b6642fe_Nqa4oMuE7.png' },
    { name: 'Powerage', img: '' },
    { name: 'Modern Tech', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/3e4f118f-5f70-452a-8ce3-c6f9cf2b1a6e_-OQ9HvZEG8.png' },
    { name: 'FuelX', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/b3674a8e-f007-4b0d-a8ac-c951d883f6c9_FteulUIOwX.png' },
    { name: 'BOBO', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/36fce251-d445-4ce1-8c1f-dece594999c5_tIe77xSfY.png' },
  
    { name: 'RK Tech', img: 'https://ik.imagekit.io/omigztpap/motogear/migrated/eelqgto5/92a1f92a-2d01-4ea9-bd2f-7d71e7103be3_bZQ0XJoVjT.png' },
    { name: 'NGK', img: '' },
    { name: 'K&N', img: '' },
    { name: 'Sena', img: '' },
  ];

  const brandMap = {
    'KTM': 'KTM',
    'BMW': 'BMW',
    'YAMAHA': 'Yamaha',
    'ROYAL ENFIELD': 'Royal Enfield',
    'DUCATI': 'Ducati',
    'HONDA': 'Honda',
    'KAWASAKI': 'Kawasaki',
    'HERO': 'Hero',
    'SUZUKI': 'Suzuki',
    'TVS': 'TVS',
    'TRIUMPH': 'Triumph',
    'BAJAJ': 'Bajaj',
    'ATHER': 'Ather',
    'OLA': 'Ola',
    'APRILIA': 'Aprilia',
    'HARLEY DAVIDSON': 'Harley-Davidson',
    'MOTUL': 'Motul',
    'AXOR': 'Axor',
    'SMK': 'SMK',
    'MT HELMETS': 'MT Helmets',
    'BARKBUSTERS': 'Barkbusters',
    'MADDOG': 'Maddog',
    'CARDO': 'Cardo',
    'MOTO TORQUE': 'Moto Torque',
    'MOTO CARE': 'Moto Care',
    'LGP': 'LGP',
    'PRO TAPER': 'Pro Taper',
    'JAWA': 'Jawa',
    'STUDDS': 'Studds',
    'NGAGE': 'Ngage',
    'BMC': 'BMC',
    'ROLON': 'Rolon',
    'VESRAH': 'Vesrah',
    'BLUARMOR': 'BluArmor',
    'EJEAS INTERCOM': 'EJEAS Intercom',
    'RED ROOSTER': 'Red Rooster',
    'POWERAGE': 'Powerage',
    'MODERN TECH': 'Modern Tech',
    'FUELX': 'FuelX',
    'BOBO': 'BOBO',
    'RK TECH': 'RK Tech',
    'NGK': 'NGK',
    'K&N': 'K&N',
    'SENA': 'Sena',
  };

  const handleBrandClick = (brandName, isBikeParam = true) => {
    clearFilters();
    const formattedBrand = brandMap[brandName.toUpperCase()] || brandName;
    const filterParam = isBikeParam ? { bike: formattedBrand } : { brand: formattedBrand };
    navigate(productsUrl(filterParam));
  };

  const brandDisplayName = (name) => brandMap[name.toUpperCase()] || name;

  const brandMarqueeItems = [...brandLogos, ...brandLogos];

  const scrollBikes = (direction) => {
    const el = bikeScrollRef.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.75, 340);
    el.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="shop-by-brand"
      className="relative py-12 sm:py-16 lg:py-20 bg-white overflow-hidden border-b border-gray-100"
    >
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Shop by Bikes (visual grid) ── */}
        <div className="relative mb-12 sm:mb-16 py-2 sm:py-4">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 uppercase tracking-[0.12em] mb-8 sm:mb-10">
            Shop by Bikes
          </h3>

          <div className="relative group/bikes">
            <button
              type="button"
              onClick={() => scrollBikes('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-800 opacity-100 sm:opacity-0 sm:group-hover/bikes:opacity-100 transition-all duration-300 hover:bg-red-600 hover:border-red-600 hover:text-white -translate-x-1/2 sm:translate-x-0 sm:left-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              aria-label="Scroll bikes left"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={() => scrollBikes('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-800 opacity-100 sm:opacity-0 sm:group-hover/bikes:opacity-100 transition-all duration-300 hover:bg-red-600 hover:border-red-600 hover:text-white translate-x-1/2 sm:translate-x-0 sm:right-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              aria-label="Scroll bikes right"
            >
              <ChevronRight size={22} />
            </button>

            <div
              ref={bikeScrollRef}
              className="flex items-stretch gap-4 sm:gap-5 lg:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 px-1 sm:px-12 scroll-smooth"
            >
            {bikeBrands.map((brand, idx) => (
              <motion.button
                key={brand.name}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: idx * 0.03, duration: 0.4 }}
                whileHover={{ y: -4 }}
                onClick={() => handleBrandClick(brand.name, true)}
                className="group flex flex-none flex-col w-[52%] min-w-[200px] max-w-[280px] sm:min-w-[220px] md:min-w-[240px] md:max-w-[300px] lg:min-w-[260px] lg:max-w-[320px] snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 rounded-lg"
              >
                <div className="relative w-full h-[188px] sm:h-[208px] md:h-[228px] lg:h-[240px] flex items-end justify-center shrink-0 bg-transparent">
                  {brand.img ? (
                    <img
                      src={brand.img}
                      alt={`${brandDisplayName(brand.name)} motorcycle`}
                      loading="lazy"
                      className="max-h-full w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <Zap size={40} strokeWidth={1.5} />
                    </div>
                  )}
                </div>
                <span className="mt-3 sm:mt-4 h-11 sm:h-12 flex items-center justify-center w-full text-center text-base sm:text-lg font-semibold text-gray-900 group-hover:text-red-600 transition-colors leading-tight px-1">
                  {brandDisplayName(brand.name)}
                </span>
              </motion.button>
            ))}
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 bg-gradient-to-l from-white to-transparent z-10" />
          </div>
        </div>

        {/* ── Section Divider: Shop by Brand ── */}
        <div className="flex items-center justify-center gap-4 my-10 sm:my-14">
          <h2
            className="text-lg sm:text-xl font-bold text-gray-900 uppercase tracking-[0.12em] text-center"
          >
            Shop by Brand
          </h2>
        </div>

        {/* ── Brand marquee (single running line) ── */}
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="overflow-hidden">
            <div className="flex w-max items-center gap-2.5 sm:gap-3.5 animate-brand-marquee motion-reduce:animate-none hover:[animation-play-state:paused]">
              {brandMarqueeItems.map((brand, i) => (
                <button
                  key={`${brand.name}-${i}`}
                  type="button"
                  onClick={() => handleBrandClick(brand.name, false)}
                  className="group relative flex shrink-0 items-center h-12 sm:h-14 px-5 sm:px-7 rounded-full border border-gray-200 hover:border-red-500 bg-gray-50 hover:bg-white transition-all duration-300 cursor-pointer overflow-hidden shadow-sm hover:shadow-md hover:shadow-red-500/10"
                >
                  <span className="relative z-10 text-gray-800 group-hover:opacity-0 group-hover:scale-90 transition-all duration-300 font-black text-xs sm:text-sm md:text-base uppercase tracking-widest whitespace-nowrap">
                    {brand.name}
                  </span>
                  <div className="absolute inset-0.5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white rounded-full p-2 overflow-hidden">
                    {brand.img ? (
                      <img
                        src={brand.img}
                        alt={`${brand.name} logo`}
                        loading="lazy"
                        className="h-6 sm:h-7 md:h-8 w-auto max-w-[80%] object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-gray-900 text-[10px] font-black uppercase tracking-wider">
                        {brand.name}
                      </span>
                    )}
                  </div>
                  <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom Stats ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 sm:mt-16 pt-8 sm:pt-10 border-t border-gray-200 grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl mx-auto"
        >
          {[
            { value: '40+', label: 'Global Brands' },
            { value: '2000+', label: 'Products' },
            { value: '100%', label: 'Authentic' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-1"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                <span className="text-red-600">{stat.value}</span>
              </div>
              <div className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest font-bold">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ShopByBrands;