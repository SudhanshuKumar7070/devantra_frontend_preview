import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full pt-16 pb-8 bg-[#f3f3f3]">
      <div className="grid grid-cols-12 gap-6 px-6 md:px-12 max-w-[1920px] mx-auto">
        {/* Brand Column */}
        <div className="col-span-12 lg:col-span-6">
          <div className="mb-4">
            <img src="/Black_bg_devantra_logo.png" alt="Devantra Logo" className="h-10" />
          </div>
          <p className="max-w-md font-body text-sm uppercase tracking-[0.1em] opacity-60 mb-6">
            Architectural precision applied to the digital realm. We build lasting foundations for the visionaries of tomorrow.
          </p>
          <div className="flex space-x-8">
            <a
              className="font-label text-xs uppercase tracking-[0.1em] text-black opacity-60 hover:opacity-100 hover:text-[#FF4F00] transition-all"
              href="#"
            >
              Instagram
            </a>
            <a
              className="font-label text-xs uppercase tracking-[0.1em] text-black opacity-60 hover:opacity-100 hover:text-[#FF4F00] transition-all"
              href="#"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Office Column */}
        <div className="col-span-6 lg:col-span-3">
          <h4 className="font-bold mb-3 text-xs uppercase tracking-[0.2em]">Office</h4>
          <address className="not-italic font-label text-xs uppercase tracking-[0.1em] opacity-60 space-y-1">
            <p>888 Brutalist Ave.</p>
            <p>Concrete District</p>
            <p>Digital City, 90210</p>
          </address>
        </div>

        {/* Inquiries Column */}
        <div className="col-span-6 lg:col-span-3">
          <h4 className="font-bold mb-3 text-xs uppercase tracking-[0.2em]">Inquiries</h4>
          <div className="font-label text-xs uppercase tracking-[0.1em] opacity-60 space-y-1">
            <a
              className="block hover:text-[#FF4F00] transition-colors"
              href="mailto:build@devantra.com"
            >
              build@devantra.com
            </a>
            <p>+1 800 DEVANTRA</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="col-span-12 mt-10 pt-6 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-label text-[10px] uppercase tracking-[0.2em] opacity-40">
            © {new Date().getFullYear()} DEVANTRA INNOVATIONS. ARCHITECTURAL PRECISION.
          </p>
          <div className="flex space-x-8">
            <a
              className="font-label text-[10px] uppercase tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity"
              href="#"
            >
              Terms
            </a>
            <a
              className="font-label text-[10px] uppercase tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity"
              href="#"
            >
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
