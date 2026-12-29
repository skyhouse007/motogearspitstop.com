import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { WHATSAPP_COMMUNITY_URL } from '@/config/contact';

const COMMUNITY_POSTER = '/images/promo/gang-of-enthusiasm-whatsapp.jpg';

const WhatsAppCommunity = () => (
  <section className="relative w-full overflow-hidden bg-white border-y border-gray-100">
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 py-8 sm:py-10 lg:py-11">
        {/* Copy */}
        <div className="flex flex-col justify-center font-poppins lg:w-[min(50%,560px)] shrink-0 lg:py-4">
          <h2 className="font-extrabold text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.1] tracking-tight text-[#0f2920]">
            Join Our{' '}
            <span className="text-[#1db954]">WhatsApp Community</span>
          </h2>

          <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base leading-relaxed text-[#2a3d32] max-w-lg">
            Be part of our <span className="font-bold text-[#0f2920]">riding community</span> for exclusive
            offers, early fresh arrivals, community rides, coupons and much more.
          </p>

          <a
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 sm:mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-3.5 sm:px-9 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#25D366]/25 transition-colors hover:bg-[#1ebe5b] group"
          >
            <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 fill-white" />
            Join the Community
            <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
          </a>
        </div>

        <div className="flex-1 min-w-0 w-full lg:flex lg:justify-end">
          <div className="relative w-full max-w-[693px] lg:max-w-none aspect-[1024/546] overflow-hidden rounded-xl sm:rounded-2xl bg-white ring-1 ring-gray-200/80 shadow-sm">
            <img
              src={COMMUNITY_POSTER}
              alt="Motogears Pitstop — Gang of Enthusiasm riding community"
              width={1024}
              height={546}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain object-center"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhatsAppCommunity;