import React from 'react';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative min-h-[800px] md:h-screen md:min-h-[700px] w-full bg-zinc-50 overflow-hidden">
            <div className="container mx-auto h-full px-4 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 pt-24 md:pt-20 pb-12 md:pb-0">
                <div className="flex-1 space-y-8 z-10 animate-fade-in-up">
                    <div className="inline-flex items-center space-x-2 bg-emerald-100/50 px-4 py-1.5 rounded-full text-emerald-800 text-sm font-medium">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span>Sustainable & Eco-Friendly</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-[#0D8106] leading-[1.1]">
                        Eco-Friendly <br />
                        <span className="text-zinc-900 font-serif italic italic-text">Non Woven Bags</span>
                    </h1>
                    <p className="max-w-xl text-lg lg:text-xl text-zinc-600 leading-relaxed font-light">
                        Providing high-quality non-woven bags with your brand name. Manufacturing and marketing sustainable carry bags for every business need.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <button className="w-full sm:w-auto px-10 py-4 bg-[#0D8106] text-white rounded-full font-bold text-lg hover:bg-[#3D4D1D] transition-all hover:scale-105 active:scale-95 shadow-xl shadow-emerald-900/10">
                            Browse Products
                        </button>
                        <button className="w-full sm:w-auto px-10 py-4 bg-white border-2 border-zinc-100 text-[#0D8106] rounded-full font-bold text-lg hover:border-zinc-200 hover:bg-zinc-50 transition-all active:scale-95">
                            Learn More
                        </button>
                    </div>
                </div>
                <div className="flex-1 relative w-full h-[350px] md:h-full min-h-[350px] md:min-h-[600px] z-0 mt-8 md:mt-0">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0D8106]/10 to-transparent rounded-[3rem] overflow-hidden rotate-3">
                        <Image
                            src="/hero.png"
                            alt="Sustainable non-woven bags"
                            fill
                            className="object-cover -rotate-4 hover:scale-110 transition-transform duration-1000"
                            priority
                        />
                    </div>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] translate-y-[1px]">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block h-[100px] w-full" fill="white">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.86,40.35,163.7,85.72,321.39,56.44Z"></path>
                </svg>
            </div>
        </section>
    );
}
