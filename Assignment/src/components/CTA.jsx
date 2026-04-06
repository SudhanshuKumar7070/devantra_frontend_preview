import React from 'react';

const CTA = () => {
  return (
    <section data-animate className="py-24 bg-black text-white overflow-hidden relative mt-8">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FF4F00]/10 blur-[120px] rounded-full" />
      <div className="px-6 md:px-12 max-w-[1920px] mx-auto text-center relative z-10">
        <h2 className="text-[clamp(2.5rem,6.5vw,5rem)] font-black tracking-tighter mb-10 uppercase leading-[0.9]">
          Construct Your <br /> Innovation Platform.
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-5">
          <button className="group relative px-12 py-5 bg-[#FF4F00] text-white font-bold text-lg uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-110 active:scale-95 magnetic-effect hover:shadow-[0_0_30px_rgba(255,79,0,0.3)]">
            <span className="relative z-10">Start The Build</span>
          </button>
          <button className="px-12 py-5 text-white font-bold text-lg uppercase tracking-widest border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300">
            View Dossier
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
