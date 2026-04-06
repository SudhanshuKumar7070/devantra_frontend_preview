import React from 'react';

const Hero = () => {
  return (
    <section data-animate className="px-6 md:px-12 mb-12 max-w-[1920px] mx-auto">
      <div className="grid grid-cols-12 gap-8 items-end">
        <div className="col-span-12 lg:col-span-8">
          <h1 className="text-[clamp(3.5rem,8.5vw,7.5rem)] font-black leading-[0.85] mb-8">
            ARCHITECTURAL <br />
            <span className="text-primary-fixed">PRECISION</span> IN <br />
            DIGITAL FORM.
          </h1>
        </div>
        <div className="col-span-12 lg:col-span-4 pb-4">
          <p className="text-lg text-on-surface-variant leading-relaxed mb-8 max-w-md">
            We carve digital ecosystems from light and shadow, merging structural integrity with avant-garde aesthetics to redefine the software landscape.
          </p>
          <div className="flex items-center gap-4">
            <span className="w-12 h-[2px] bg-primary-fixed" />
            <span className="font-label text-xs uppercase tracking-[0.2em] font-bold">
              Innovation Consulting
            </span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="mt-10 relative aspect-[21/9] overflow-hidden group rounded-xl">
        <img
          className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0"
          alt="Ultra-modern brutalist concrete skyscraper reflecting a deep orange sunset against a clear dark sky"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy_dU6p6KmWWRD6KY5Q2UmdFToI9KncHkFbmEx0oUEFBCoeH20qk7rW4gnxkd7mrMPGN23ccWjPptek-9Un7iIfHsO9J2LCiHcFwCwspepQU96yRUZxJMmgh0JksKElALOgMDC7DGmchl_p72EwhgNsnC-WPnio5FVcN0O6JB-SSe_Fc8VcDNtxXPMax6RWep_YaOQR27w1oPSFfkbK0ngqqnJZ4XFaOoiXpHYVoiv-z0BsjFr2A2SLRtvBJQYHItiG7LvmPr9Tis-"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        <div className="absolute bottom-8 left-8">
          <div className="bg-white/10 backdrop-blur-md px-6 py-4 inline-block rounded-lg border border-white/10">
            <p className="font-label text-xs text-white uppercase tracking-[0.3em]">
              Project Ref: 001-ALPHA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
