import React from 'react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-end px-6 md:px-12 pb-32 pt-40 bg-surface overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover grayscale opacity-15 mix-blend-multiply" 
            alt="Brutalist architecture background" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX0fUX8J0IHHw0EtUJfnoAFbF7GxJOJsSOqxsDGOCCvyEQP0L1v-eLHH1l9Gm3OW7b-s3Gjc33EXKwyMP79_GFrKhuDPcEPdr0Ilvdp51lJRsDTwU231vNNZnwYBtiSTf0L0M7JAzc2AxJdXE0JYil1WTDnXHleG0Ou91C_dBm-uFl6nCs0N64YxmpckXtcUbb6kDVT9usY22dgjhA0WKMz3H3Cu4x3qX4wMW2FzI2yOg4lzWO7O4VCWh8IhEkNIZ-6Qbvqy-u-NXA"
          />
        </div>
        <div className="relative z-10 w-full max-w-[1920px] mx-auto">
          <div className="max-w-4xl">
            <h1 className="text-[clamp(4rem,10vw,9rem)] font-black tracking-tighter text-black leading-[0.85] mb-8 uppercase">
              Engineering<br/>Global<br/><span className="text-primary-fixed">Excellence.</span>
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant font-light max-w-2xl leading-relaxed">
              A collaborative ecosystem where high-precision engineering meets radical innovation. We design the frameworks that sustain the future of industry.
            </p>
          </div>
        </div>
      </section>

      {/* Collaborators Section */}
      <section className="py-32 px-6 md:px-12 bg-surface-container-low" id="collaborators">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-black uppercase">Collaborators</h2>
            <p className="text-on-surface-variant max-w-sm md:text-right font-light text-lg">
              The multidisciplinary minds steering our global initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
            {/* Collaborator 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 rounded-xl">
                <img 
                  className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0" 
                  alt="Marcus Thorne" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSD4vIz4gqagrFNIwn4S5nAXWaNyfi5gxXYlTYvrhfpNLL0vEYtE0l1sxr4nX7ojQygYtCKlSS-TtH0xSuR2Pi4DiCMXVf1Kf3B8mvKu_WT1spgDx2RCSvvMPWgP9gz52g4vBu-_v6pzrw9Nqa8-aTSY_C3QrdXlkY9ftzaZj4RzuV_Zcx8X8z1xCwxDkjQ1aVsHFG409aAyJFD-Q6YjUVQ1rO87P6xyjlYGYckRHXcef0Y427jglY_SyZr_6WPBXIhxAi2j6SJtw2"
                />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-black mb-1">Marcus Thorne</h3>
              <p className="text-xs uppercase tracking-widest text-primary-fixed font-bold">Structural Engineer</p>
            </div>

            {/* Collaborator 2 */}
            <div className="group lg:mt-16 cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 rounded-xl">
                <img 
                  className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0" 
                  alt="Elena Vance" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXCF88mQi9XG_S6tWAWR4bX6E3MjyFvH7IV1ZdKgUC61NM3qCg9MfA1xdXtPbYlS1hAltdO4aqTElRJAMBeDrV44dFCLpAfi7tuUzpBXCW5M22WVrGkBKW_t_5WRFxewErUDqfUKvu6TWZLjpqzvruCUKT3mgdgqJL1D8COMjUbe_xiifdQn2sWGg_UoVQFQDujAK3LpiZ6zlE2GKLKrjpVb-XcdwY6mlWUpOoKwj7R8clnedkS3wk7gxlCbARN9gRRZubjZd3luO-"/>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-black mb-1">Elena Vance</h3>
              <p className="text-xs uppercase tracking-widest text-primary-fixed font-bold">UI Architect</p>
            </div>

            {/* Collaborator 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 rounded-xl">
                <img 
                  className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0" 
                  alt="Julian Graves" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGMcD9OTxjPA_dPMVldfTAjrGDPv9MmkHmBQPgwUh_f4_z10gHIXQMRvlCaTtQYyGp76E9-SXoztXT4mtC31r65X86zTCwZeZ2A5a8j-qgujHb1aG8hVnJ2M1wrXFDi2f1In4eME6CpW4IPSyxujtPSwxQl6e1Dq51MgzvbTIg0mJX21e3PmxDlQvwT9ccZXqAZF9cLZFPjlpN4dEF4rW76505oVZsDtyGFwRc3oyxLpDUNqLyaIEx5nj6GslX_IpWfnEUd3oRNvVQ"/>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-black mb-1">Julian Graves</h3>
              <p className="text-xs uppercase tracking-widest text-primary-fixed font-bold">Systems Specialist</p>
            </div>

            {/* Collaborator 4 */}
            <div className="group lg:mt-16 cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 rounded-xl">
                <img 
                  className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0" 
                  alt="Sasha Kross" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA63PC4h2F-h3Oy7enUJLViACQrNCURUOtKXeecJg-qqfjGXZDSAK5cZ9CsDj7uR9Inp0uQEadFyBfy-pLeM-SGwDDta7-BMc86N_Yg0ZEtFhE39e0QDmzQvaoZOBvNbBw5yrLFyanCRNr5V6_x6ZQV4Y2G0WPSL8AdeQluIGDgZM25cPKf00HeMHnXYIqRyiScX9lVHrV993340XAKBBbEDd862_1we1g59hBNJpfQYEPlOO-GPJrkVNq2ITrqoN6hYKHitg66IJzZ"/>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-black mb-1">Sasha Kross</h3>
              <p className="text-xs uppercase tracking-widest text-primary-fixed font-bold">Creative Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section (Logo Wall) */}
      <section className="py-32 px-6 md:px-12 bg-white" id="clients">
        <div className="max-w-[1920px] mx-auto border-t border-black/10 pt-20">
          <span className="text-xs font-bold tracking-[0.2em] text-on-surface-variant mb-12 block uppercase">Strategic Partnerships</span>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 md:gap-16 items-center opacity-30 grayscale contrast-125 hover:opacity-100 transition-opacity duration-500">
            <div className="flex justify-center font-black text-2xl tracking-tighter hover:text-primary-fixed transition-colors">APEX GLOBAL</div>
            <div className="flex justify-center font-black text-2xl tracking-tighter hover:text-primary-fixed transition-colors">GLOBAL DYNAMICS</div>
            <div className="flex justify-center font-black text-2xl tracking-tighter hover:text-primary-fixed transition-colors">PRISM ANALYTICS</div>
            <div className="flex justify-center font-black text-2xl tracking-tighter hover:text-primary-fixed transition-colors">AXON CORP</div>
            <div className="flex justify-center font-black text-2xl tracking-tighter hover:text-primary-fixed transition-colors">METRIK IND.</div>
          </div>
        </div>
      </section>

      {/* Client Reviews (Testimonials) */}
      <section className="py-32 px-6 md:px-12 bg-surface" id="testimonials">
        <div className="max-w-[1920px] mx-auto">
          <div className="space-y-32">
            {/* Testimonial 1 */}
            <div className="max-w-5xl">
              <blockquote className="text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight mb-12 italic text-black">
                "Devantra doesn't just build systems; they craft digital monuments. Their approach to structural integrity in UI is unparalleled."
              </blockquote>
              <div className="flex items-center gap-6">
                <div className="w-12 h-1 bg-primary-fixed"></div>
                <div>
                  <p className="font-bold text-lg text-black">Jonathan Sterling</p>
                  <p className="text-xs uppercase tracking-widest text-on-surface-variant">CEO, Apex Global</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="max-w-5xl ml-auto text-right">
              <blockquote className="text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight mb-12 italic text-black">
                "The precision with which they handle complex ecosystems is what makes them our only choice for global scalability."
              </blockquote>
              <div className="flex items-center gap-6 justify-end">
                <div>
                  <p className="font-bold text-lg text-black">Sarah Jenkins</p>
                  <p className="text-xs uppercase tracking-widest text-on-surface-variant">CTO, Global Dynamics</p>
                </div>
                <div className="w-12 h-1 bg-primary-fixed"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 px-6 md:px-12 bg-black text-white relative mt-8">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FF4F00]/20 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-[1920px] mx-auto text-center relative z-10">
          <h2 className="text-[clamp(3.5rem,8vw,7rem)] font-black tracking-tighter mb-16 max-w-5xl mx-auto leading-[0.9] uppercase">
            Partner with the Architects of the Future.
          </h2>
          <Link to="/inquire" className="group inline-flex items-center gap-4 text-2xl font-bold tracking-tight bg-primary-fixed px-10 py-5 rounded-full hover:scale-105 transition-all duration-300 shadow-xl shadow-primary-fixed/20 magnetic-effect">
            Begin Collaboration 
            <span className="material-symbols-outlined text-3xl transition-transform group-hover:translate-x-2">arrow_forward</span>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Portfolio;
