import React from 'react';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer id="contact" className="bg-[#0D8106] text-white py-32 mt-32 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 relative z-10">
                <div className="space-y-10 lg:col-span-1">
                    {/* <Logo className="h-10" light={true} /> */}
                    <Image src="/logo1.png" alt="Greenland Logo" width={200} height={40} className="h-10 w-auto object-contain" priority />
                    <p className="max-w-xs text-emerald-100/70 text-lg leading-relaxed font-light">
                        Providing high-quality eco-friendly carry bags for every brand. Green Land, non-woven bag manufacturing and marketing company.
                    </p>
                    <div className="flex space-x-4">
                        {/* Social items would go here */}
                    </div>
                </div>

                <div className="space-y-10">
                    <h4 className="text-xl font-bold tracking-tight text-white/90 underline decoration-emerald-400 decoration-2 underline-offset-8">Quick Links</h4>
                    <ul className="space-y-4 text-emerald-100/60 font-medium">
                        <li><a href="/" className="hover:text-emerald-300 transition-colors">Home</a></li>
                        <li><a href="#products" className="hover:text-emerald-300 transition-colors">Products</a></li>
                        <li><a href="#about" className="hover:text-emerald-300 transition-colors">About Us</a></li>
                    </ul>
                </div>

                <div className="space-y-10">
                    <h4 className="text-xl font-bold tracking-tight text-white/90 underline decoration-emerald-400 decoration-2 underline-offset-8">Support</h4>
                    <ul className="space-y-4 text-emerald-100/60 font-medium">
                        <li><a href="#" className="hover:text-emerald-300 transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-emerald-300 transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-emerald-300 transition-colors">Help Center</a></li>
                    </ul>
                </div>

                <div className="space-y-10">
                    <h4 className="text-xl font-bold tracking-tight text-white/90 underline decoration-emerald-400 decoration-2 underline-offset-8">Newsletter</h4>
                    <p className="text-emerald-100/60">Stay updated with our latest sustainable solutions.</p>
                    <div className="flex max-w-sm rounded-full overflow-hidden bg-white/5 border border-white/10 p-1">
                        <input type="email" placeholder="Your email" className="bg-transparent px-6 py-3 text-sm focus:outline-none w-full" />
                        <button className="bg-white text-[#0D8106] px-6 py-3 rounded-full text-sm font-bold hover:bg-emerald-50 transition-colors active:scale-95">Send</button>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-32 pt-16 border-t border-white/10 text-emerald-100/40 text-center text-sm font-medium tracking-wide">
                &copy; {new Date().getFullYear()} Greenland Non Woven. All rights reserved.
            </div>
        </footer>
    );
}
