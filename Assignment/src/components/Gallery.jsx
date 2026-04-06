import React from 'react';

const Gallery = () => {
  return (
    <section data-animate className="py-16 px-6 md:px-12 max-w-[1920px] mx-auto">
      <div className="mb-12 ml-auto max-w-2xl text-right">
        <h2 className="text-5xl font-black mb-4 italic leading-none">
          AESTHETIC <br />UTILITY.
        </h2>
        <p className="text-on-surface-variant text-lg leading-relaxed">
          Our archives showcase the intersection of brutalist digital design and fluid user experience. Every pixel is a calculated decision in the pursuit of perfection.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="aspect-[3/4] overflow-hidden group relative rounded-lg">
          <img
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
            alt="Minimalist modern interior with clean lines and high contrast lighting, featuring a single orange designer chair"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlkaxnZNnEA2LCRjWP6j6tRhcNf2ASPVd89d2hhNwoipbe_wV0E2WiHQHz9qcb2juAtUm_5IbvjtpeCygxpRqkLjeHjryGXEvdn6F5nV-gmQcInIm2ILYZgrO5hbKyYHaxTXGVA4In4OXKWSW1r-sBlOSpCsj0u1DOT4RHZNZmmstDg6Asnxdq0AUyONyiqIuKFY-Jr-f9wZ9AARGOONgSk4gX-CHcitPGbLvIK8IimDfhw1ImJCcgEaNDFDzBNfZncsq2HwBx4DWd"
          />
          <div className="absolute inset-0 bg-[#FF4F00]/0 group-hover:bg-[#FF4F00]/10 transition-colors duration-500" />
        </div>
        <div className="aspect-[3/4] overflow-hidden group relative translate-y-6 rounded-lg">
          <img
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
            alt="Close up of high-end server rack with glowing orange LEDs and sleek dark metal housing"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa_AsRXq5pijAyk5pdlXhdbgETAcaxcggbw8sn4N7yOMP4D_H2UTqeUfmqxHjfyUvvlLraFnyXhtzmKJj9Kt7IV-9RtWMD-3tD5O0PDA51vOcoFnAvAw4xfRIKYfYA5ceTGJAR_m49Gm0gAl6878FDWvijzhBeb5ENA6Ut7PzXkY2hDudfSqdD_ks8Ouj9_JyRzli5OQe-H_wjkvfM0KD1zLs0L1njuImM_OLaPyWJP6WmHbXtjFdM2Ys6WmtpueE0HG_7oZPHOd5Q"
          />
          <div className="absolute inset-0 bg-[#FF4F00]/0 group-hover:bg-[#FF4F00]/10 transition-colors duration-500" />
        </div>
        <div className="aspect-[3/4] overflow-hidden group relative rounded-lg">
          <img
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
            alt="Abstract visualization of data flowing as geometric lines in a dark space with orange highlights"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYu51AvmN9eoQR2WdL0hArTEP7paqm8h_KnO2lyyHYNtFbIRBSZvpRtDRvz_D2lkuPOlHQd1PvkWmWhqxDiiKE5GG_NOwWO5K42e7mJOy0K95tX3-B1yY8jxkkFkMqNVBujzJH94m5tIcmMSO25QYSTjWc6R75IJ-FsN5oNOJr1F8M-npE4g-_aRFWC-TjZioBfu3gwMY5Yv_xAoR9ZK1LxwZFF4Bo02K1TCLoKIE6v2J9dZALvrgdTcgO11-dXeXGuwwaOnq53tBA"
          />
          <div className="absolute inset-0 bg-[#FF4F00]/0 group-hover:bg-[#FF4F00]/10 transition-colors duration-500" />
        </div>
      </div>
    </section>
  );
};

export default Gallery;
