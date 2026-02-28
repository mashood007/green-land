import Image from 'next/image';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Products from '../components/Products';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <div id="about" className="py-24 bg-zinc-50">
          <div className="container mx-auto px-4 text-center space-y-8 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D8106]">
              About Green Land
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-zinc-600 leading-relaxed font-light">
              We are a leading non-woven bags manufacturing and marketing company dedicated to providing sustainable, eco-friendly carry solutions. Our mission is to help brands make a positive environmental impact while maintaining the highest quality standards.
            </p>
          </div>
        </div>
        <Products />

        {/* Manufacturing Section */}
        <section className="py-32 bg-[#0D8106]/5">
          <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-20">
            <div className="flex-1 space-y-10 order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0D8106]">
                State of the Art <br />
                <span className="text-zinc-900">Manufacturing</span>
              </h2>
              <p className="text-lg text-zinc-600 leading-relaxed max-w-xl">
                Our facility uses the latest technology in non-woven fabric production and bag manufacturing. From D-cut to Bopp Metallic, every product is crafted with precision and care to meet your brand's unique needs.
              </p>
              <ul className="space-y-6">
                {[
                  "Eco-friendly materials only",
                  "High-definition custom printing",
                  "Fast turnaround times",
                  "Global shipping and support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-zinc-700 font-semibold group">
                    <span className="h-6 w-6 rounded-full bg-[#0D8106] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
