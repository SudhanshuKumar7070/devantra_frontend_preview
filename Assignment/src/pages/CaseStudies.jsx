import React from 'react';

const CaseStudies = () => {
  return (
    <>
      <section className="px-6 md:px-12 mb-24 max-w-[1920px] mx-auto pt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <p className="text-sm tracking-[0.1em] uppercase text-primary-fixed font-bold mb-4">Case Studies</p>
            <h1 className="text-[clamp(3rem,6vw,4.5rem)] font-black tracking-[-0.04em] leading-[1.05] text-black">
              Architectural <span className="text-primary-fixed">Precision</span> in Digital Form.
            </h1>
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2 text-xs tracking-widest uppercase font-bold border-b-2 border-primary-fixed text-primary-fixed transition-all">All Projects</button>
            <button className="px-6 py-2 text-xs tracking-widest uppercase font-bold text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary-fixed transition-all">Infrastructure</button>
            <button className="px-6 py-2 text-xs tracking-widest uppercase font-bold text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary-fixed transition-all">Interface</button>
            <button className="px-6 py-2 text-xs tracking-widest uppercase font-bold text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary-fixed transition-all">Analytics</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-32 gap-x-12">
          {/* Case Study 1 */}
          <div className="md:col-span-7 group cursor-pointer">
            <div className="overflow-hidden mb-8 aspect-[16/10] bg-surface-container-low rounded-xl">
              <img 
                alt="Metastructure Alpha" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvdNkTBww4xNV8kj2LstrqFKaA8kj2P702hrssYgKm2LKz9feaSdREOuFygcYmqIEujfIjvWSJowMRpiM3C1QCXUIE04IuHGd-8D7rHXtgrjzvUBqI3-VwFErBD6amE1RDKHGqoPO4vjOgTy_ort5Q-unElRGua9LwWvI-NLe9lz1XLmqzxcgmNzmBXAJR5GstPh67jvK1GGv3D71xJMCpofRQI_jRlFPR5PbWBi725e2KyQ0viXqtJipNGK8ejf1O9JnMJq6nMOWu"
              />
            </div>
            <div className="max-w-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">01 / Infrastructure</span>
                <div className="h-px w-8 bg-outline-variant/40"></div>
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">2024</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-4 text-black">Metastructure Alpha</h2>
              <p className="text-base text-on-surface-variant mb-8 leading-relaxed">Reimagining urban connectivity through a decentralized architectural framework. A study in mass, void, and digital flow.</p>
              <button className="flex items-center gap-2 group/btn text-primary-fixed font-bold tracking-tight uppercase text-sm">
                Explore Deep Dive
                <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2">arrow_forward</span>
              </button>
            </div>
          </div>
          
          {/* Case Study 2 */}
          <div className="md:col-span-5 md:mt-48 group cursor-pointer">
            <div className="overflow-hidden mb-8 aspect-[4/5] bg-surface-container-low rounded-xl">
              <img 
                alt="The Void Terminal" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1kBFCLgnEB_cTT2slnHueZFRvkoeJlfqH0vY2i3FiIDq5bPo0PXTUqioxWUrCrqRmGiM6pu5f8cQrYNW7CmM0no8VIh0LH4SCdDBoYd2pRhrn1Xj-swqrW_GTeN21ICDoN67EU47hRieliVxtzxTa8-WL0i9zivR2eT8Y6RGzvVLluiBsZ2GuvwidwWCw-ceLsz-LZpjla6lTMMEZ9WO8GZ7IiNIUkAx-KAOLP8kb_XUktH9_ywHz9l3m2umg7Lyf3lfH2bCW8UwI"
              />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">02 / Interface</span>
                <div className="h-px w-8 bg-outline-variant/40"></div>
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">2024</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-4 text-black">The Void Terminal</h2>
              <p className="text-base text-on-surface-variant mb-8 leading-relaxed">A zero-UI approach to high-frequency trading terminals. Removing the noise to reveal the data architecture.</p>
              <button className="flex items-center gap-2 group/btn text-primary-fixed font-bold tracking-tight uppercase text-sm">
                Explore Deep Dive
                <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2">arrow_forward</span>
              </button>
            </div>
          </div>
          
          {/* Case Study 3 */}
          <div className="md:col-span-5 group cursor-pointer">
            <div className="overflow-hidden mb-8 aspect-[4/5] bg-surface-container-low rounded-xl">
              <img 
                alt="Ether Workspace" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzIE1i4rZ8T5BxYnADod_EbJrN26065tHNIttNVHNUZnnbmM5DzxhHmIMjtGd_gDCjGuEsQekneLweiULYGrsuLfGBP7BqbjN-qJ65LPizAoGj7Avi5NI3GJgSgsDO_ENj1WMln3SqH7Fe8hmNxyrbkk4b8rqNTtLC497RXUg0MQvI81eIVWfXcvXDLVQAg_-lkyEHIpguW6qIUIZ0SToY4T7CKITk2Wd-jgotCDkInihLLyZ2wn6FOZgidD5S8tHPUum0V_xYtHOQ"
              />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">03 / Environment</span>
                <div className="h-px w-8 bg-outline-variant/40"></div>
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">2023</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-4 text-black">Ether Workspace</h2>
              <p className="text-base text-on-surface-variant mb-8 leading-relaxed">Spatial design for the post-physical era. Bridging the gap between tactile surfaces and virtual collaboration.</p>
              <button className="flex items-center gap-2 group/btn text-primary-fixed font-bold tracking-tight uppercase text-sm">
                Explore Deep Dive
                <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2">arrow_forward</span>
              </button>
            </div>
          </div>
          
          {/* Case Study 4 */}
          <div className="md:col-span-7 md:mt-32 group cursor-pointer">
            <div className="overflow-hidden mb-8 aspect-[16/10] bg-surface-container-low rounded-xl">
              <img 
                alt="Prism Analytics" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1hgkoaGhk3pPaXwkuNMzmP0H2ub63xoZytTGBNQM0ubh-MuZrd5FGp_VjJ7K0ut2ZX12HdOi67hVPkt8u_nzQqaGaYU-K6NNwaj3nDJvfXaAA4D4dFKjHSZ-sHAeFB8d46eO67a_Cy6uatyEVw_MVSYlMp5RZFxhzrWW7DLnYi2QOdg8zxErAfxSiDfo1Oygtx5RYNxcVTa8xgE5XRkjpEloamMvVqZH2YI1t_Tf9zj6iCMxKhmk2_nWdhCqS2cNvAwa8c2uI7j6g"
              />
            </div>
            <div className="max-w-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">04 / Analytics</span>
                <div className="h-px w-8 bg-outline-variant/40"></div>
                <span className="text-xs uppercase tracking-[0.1em] text-on-surface-variant">2023</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-4 text-black">Prism Analytics</h2>
              <p className="text-base text-on-surface-variant mb-8 leading-relaxed">Visualizing the invisible. A predictive modeling system for global supply chain resilience.</p>
              <button className="flex items-center gap-2 group/btn text-primary-fixed font-bold tracking-tight uppercase text-sm">
                Explore Deep Dive
                <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-surface-container-high relative overflow-hidden mt-12 mb-20">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12 text-black">Interested in building with Devantra?</h3>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button className="px-10 py-5 bg-primary-fixed text-white font-bold rounded-full transition-transform hover:scale-105 active:scale-95 magnetic-effect">
              Start a Consultation
            </button>
            <button className="px-10 py-5 bg-white shadow-sm border border-black/5 text-black font-bold rounded-full transition-transform hover:scale-105 active:scale-95">
              Download Portfolio
            </button>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-1/4 h-full bg-[#FF4F00]/5 blur-[80px] rounded-full pointer-events-none" />
      </section>
    </>
  );
};

export default CaseStudies;
