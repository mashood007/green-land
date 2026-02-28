import React from 'react';
import Image from 'next/image';

const products = [
    {
        id: 1,
        name: "D Cut Bags",
        description: "Elegant and sturdy non-woven bags with a convenient D-cut handle. Versatile for all business types.",
        image: "/d-cut.png",
        color: "bg-emerald-50"
    },
    {
        id: 2,
        name: "W Cut Bags",
        description: "Commonly known as vest-type bags, offering great capacity and ease of carrying. Strong and reliable.",
        image: "/w-cut.jpg",
        color: "bg-blue-50"
    },
    {
        id: 3,
        name: "Box Type Bags",
        description: "Premium bags with a flat bottom that stand upright. Perfect for retail and luxury items.",
        image: "/box-bag.png",
        color: "bg-orange-50"
    },
    {
        id: 4,
        name: "Bopp Metallic",
        description: "High-end bags with a shiny, metallic finish for a luxury shopping experience. Highly durable.",
        image: "/metallic-bags.jpeg",
        color: "bg-purple-50"
    },
    {
        id: 5,
        name: "Big Shopper",
        description: "Extra-large bags designed for heavy-duty shopping. Available with custom high-quality printing.",
        image: "/big-shopper.png",
        color: "bg-red-50"
    },
    {
        id: 6,
        name: "Non Woven Fabric",
        description: "High-quality raw non-woven fabric rolls for various industrial and creative applications.",
        image: "/non-woven-fabric.png", // We'll crop this or use as is
        color: "bg-amber-50"
    }
];

export default function Products() {
    return (
        <section id="products" className="py-32 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20 animate-fade-in-up">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0D8106]">
                            Curated <span className="text-zinc-400">Products</span>
                        </h2>
                        <p className="max-w-xl text-zinc-600 text-lg leading-relaxed">
                            Top quality non-woven bags manufacturing and marketing. Choose the perfect carry bag for your brand.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group relative flex flex-col p-8 rounded-[2rem] border border-zinc-100 bg-white transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-900/5 hover:-translate-y-2 hover:border-[#0D8106]/10"
                        >
                            <div className={`aspect-square w-full relative rounded-2xl ${product.color} overflow-hidden mb-8 transition-transform group-hover:scale-95 duration-700`}>
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-zinc-900 mb-3 group-hover:text-[#0D8106] transition-colors">{product.name}</h3>
                            <p className="text-zinc-500 leading-relaxed text-base line-clamp-2">
                                {product.description}
                            </p>
                            <div className="mt-8 pt-8 border-t border-zinc-50 flex items-center justify-between">
                                <span className="text-xs font-bold tracking-widest text-[#0D8106]/60 uppercase">High Quality</span>
                                <button className="h-10 w-10 flex items-center justify-center rounded-full bg-zinc-50 border border-zinc-100 group-hover:bg-[#0D8106] group-hover:text-white transition-all">
                                    &rarr;
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
