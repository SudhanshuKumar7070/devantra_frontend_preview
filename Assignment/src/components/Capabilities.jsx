import React from 'react';

const Capabilities = () => {
  return (
    <section className="bg-surface-container-low py-16">
      <div data-animate className="px-6 md:px-12 max-w-[1920px] mx-auto">
        <div className="flex justify-between items-baseline mb-12">
          <h2 className="text-4xl font-black">THE BLUEPRINT</h2>
          <span className="font-label text-xs uppercase tracking-[0.2em] opacity-40">
            Core Capabilities
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-5 md:h-[700px]">
          {/* Large Feature */}
          <div className="md:col-span-2 md:row-span-2 bg-white p-10 flex flex-col justify-between group hover:bg-primary-fixed transition-colors duration-500 rounded-xl overflow-hidden">
            <div>
              <span className="material-symbols-outlined text-4xl mb-5 group-hover:text-white transition-colors">
                architecture
              </span>
              <h3 className="text-3xl font-bold mb-3 group-hover:text-white transition-colors">
                Software Architecture
              </h3>
              <p className="text-on-surface-variant group-hover:text-white/90 transition-colors leading-relaxed text-lg">
                Designing robust, scalable foundations that support the weight of global operations while maintaining peak performance.
              </p>
            </div>
            <div className="overflow-hidden aspect-video mt-5 rounded-lg">
              <img
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                alt="Microchip circuitry illuminated with glowing orange light on a dark obsidian surface"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFpuy1PyV0_k-HInZbgKA9bXoQqH2V3TE0o560Qr6BGKeFLxQKh_3ngmtsqH0xjsGiHjXjXGCkEtCc0jjMWnwq8z6MP6pHzyJYE0E0TJcNwXet77slq89qwp8ShAsNq9dPATBHMQDWexBPAG9b7eEjNyng9fxrMUy_Dr4TlywUnz7pESW4bzjGhrcr5ZhjEbWltaVND4il5nm-amxFnYlbPLmTozaIKIb8JuKmuIGzYfZLuKbhzYEHKv0CKkbGXouXHkXHXyFxSa1M"
              />
            </div>
          </div>
          {/* Medium Feature */}
          <div className="md:col-span-2 bg-surface-container-highest p-10 flex items-center gap-8 group cursor-pointer overflow-hidden rounded-xl">
            <div className="w-1/2">
              <h3 className="text-2xl font-bold mb-3">Spatial UI Design</h3>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Three-dimensional interaction models for the next generation of computing.
              </p>
            </div>
            <div className="w-1/2 h-full overflow-hidden rounded-lg">
              <img
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110"
                alt="Abstract 3D glass spheres floating in a void with volumetric lighting and orange refractions"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs-jfrrV9QswcGG7jlJBxQU44ssDouEzn_njS09MBDwlV44FiknzycYDk8FIu3T8Axm8PcDLxKoDuTfOP7jP3mSIrTxHXdLta0D4zPVfCgHRuBcCHIDnOxmEDmzkniJYktJyWiLKuNAqeoyr-zHAWWkLfyvY91wjMzbkmVwzBnrTYEiNZRQ-W-2IN4cL10rvHfGpSiv4QXpvdGwHsHLdcA9LfSSodygR8WXl0VI0XUnPneRo4KoWmUQ-oN9F2bQJMIKVF2XHyx_D1p"
              />
            </div>
          </div>
          {/* Small Feature 1 */}
          <div className="bg-black p-8 text-white flex flex-col justify-center items-center text-center group rounded-xl">
            <span className="material-symbols-outlined text-[#FF4F00] text-4xl mb-3 group-hover:scale-125 transition-transform duration-500">
              query_stats
            </span>
            <h3 className="text-lg font-bold mb-1">Predictive Modeling</h3>
            <p className="text-white/60 text-xs uppercase tracking-widest">Anticipate. Evolve.</p>
          </div>
          {/* Small Feature 2 */}
          <div className="bg-white p-8 flex flex-col justify-center items-center text-center border-l-4 border-[#FF4F00] rounded-xl shadow-sm">
            <span className="material-symbols-outlined text-4xl mb-3">lightbulb</span>
            <h3 className="text-lg font-bold mb-1 text-black">Innovation Strategy</h3>
            <p className="text-black/60 text-xs uppercase tracking-widest">Consulting &amp; Vision</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
