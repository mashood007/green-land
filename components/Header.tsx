import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-zinc-100">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link href="/">
                    <Image src="/logo1.png" alt="Greenland Logo" width={200} height={40} className="h-10 w-auto object-contain" priority />
                </Link>
                <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
                    <Link href="#products" className="text-zinc-600 hover:text-[#0D8106] transition-colors">Products</Link>
                    <Link href="#about" className="text-zinc-600 hover:text-[#0D8106] transition-colors">About Us</Link>
                    <Link href="#contact" className="text-zinc-600 hover:text-[#0D8106] transition-colors">Contact</Link>
                </nav>
                <button className="bg-[#0D8106] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#3D4D1D] transition-all hover:shadow-lg active:scale-95">
                    Get Quote
                </button>
            </div>
        </header>
    );
}
