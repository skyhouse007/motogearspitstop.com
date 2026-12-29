import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { productsUrl } from '@/utils/urlUtils';

const HERO_IMAGE = '/images/hero/adventure-rider-hero.jpg';

const GangOfEnthusiasmHero = () => {
  return (
    <div className="relative w-full bg-gray-950 flex justify-center px-0">
      <div
        className="
          relative w-full mx-auto
          aspect-[16/9] max-h-[min(85vh,680px)]
          min-h-[220px] sm:min-h-[280px]
        "
      >
        <img
          src={HERO_IMAGE}
          alt="Adventure rider on a mountain summit — Motogears Pitstop"
          loading="eager"
          fetchPriority="high"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover object-[72%_42%] sm:object-[78%_40%]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent pointer-events-none" />

        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-16 sm:pt-20">
          <div className="px-4 sm:px-8 md:px-12 lg:px-16 pb-5 sm:pb-6 md:pb-8">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-xl">
              <Link
                to={productsUrl()}
                className="
                  group inline-flex items-center justify-center gap-2
                  bg-red-600 hover:bg-red-500
                  text-white font-bold uppercase tracking-[0.14em]
                  px-7 py-3.5 sm:px-8 sm:py-4
                  text-xs sm:text-sm
                  transition-colors duration-300
                  shadow-lg shadow-red-600/30
                  w-full sm:w-auto
                "
              >
                Shop Gear
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>

              <Link
                to={productsUrl({ category: 'Riding Gear' })}
                className="
                  group inline-flex items-center justify-center gap-2
                  border-2 border-white/80 bg-white/10 hover:bg-white/20
                  backdrop-blur-sm text-white font-bold uppercase tracking-[0.14em]
                  px-7 py-3.5 sm:px-8 sm:py-4
                  text-xs sm:text-sm
                  transition-colors duration-300
                  w-full sm:w-auto
                "
              >
                Riding Essentials
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GangOfEnthusiasmHero;