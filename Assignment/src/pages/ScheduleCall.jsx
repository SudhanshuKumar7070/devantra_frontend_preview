import React from 'react';

const ScheduleCall = () => {
  return (
    <>
      <section className="px-6 md:px-12 mb-24 max-w-[1920px] mx-auto grid grid-cols-12 pt-16">
        <div className="col-span-12 lg:col-span-8">
          <h1 className="text-[clamp(3.5rem,8vw,7rem)] font-black tracking-tighter leading-[0.85] uppercase mb-8">
            Build the<br/><span className="text-primary-fixed">Future</span>
          </h1>
          <p className="text-xl max-w-xl text-on-surface-variant opacity-80 font-light leading-relaxed">
            Reserve a session with our architectural strategists. Precision-guided consultation for ambitious structures and digital platforms.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 mb-32 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Left Column: Calendar UI */}
          <div className="col-span-1 md:col-span-6 lg:col-span-5 bg-surface-container-low p-8 md:p-12 rounded-2xl shadow-sm border border-black/5">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant">Select Date</h2>
              <div className="flex gap-4">
                <span className="material-symbols-outlined cursor-pointer hover:text-primary-fixed transition-colors">chevron_left</span>
                <span className="font-bold tracking-tight text-sm">OCTOBER 2024</span>
                <span className="material-symbols-outlined cursor-pointer hover:text-primary-fixed transition-colors">chevron_right</span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-8 text-center text-xs font-black opacity-40">
              <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              <div className="aspect-square"></div><div className="aspect-square"></div>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(day => (
                <button key={day} className="aspect-square flex items-center justify-center text-base hover:bg-black/5 hover:text-primary-fixed rounded-full transition-all font-medium">
                  {day}
                </button>
              ))}
              <button className="aspect-square flex items-center justify-center text-base bg-primary-fixed text-white font-bold rounded-full shadow-lg shadow-primary-container/30 transition-transform hover:scale-110">
                11
              </button>
              {[12, 13, 14, 15].map(day => (
                <button key={day} className="aspect-square flex items-center justify-center text-base hover:bg-black/5 hover:text-primary-fixed rounded-full transition-all font-medium">
                  {day}
                </button>
              ))}
            </div>

            <div className="mt-12 pt-12 border-t border-black/5">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant mb-6">Available Slots</h3>
              <div className="grid grid-cols-2 gap-4">
                <button className="py-4 px-6 bg-white rounded-xl text-left border-l-4 border-primary-fixed font-bold tracking-tight shadow-sm">
                  09:00 AM
                </button>
                <button className="py-4 px-6 bg-black/5 hover:bg-white border-l-4 border-transparent hover:border-black/20 rounded-xl text-left transition-all opacity-70 hover:opacity-100 font-medium tracking-tight">
                  11:30 AM
                </button>
                <button className="py-4 px-6 bg-black/5 hover:bg-white border-l-4 border-transparent hover:border-black/20 rounded-xl text-left transition-all opacity-70 hover:opacity-100 font-medium tracking-tight">
                  02:00 PM
                </button>
                <button className="py-4 px-6 bg-black/5 hover:bg-white border-l-4 border-transparent hover:border-black/20 rounded-xl text-left transition-all opacity-70 hover:opacity-100 font-medium tracking-tight">
                  04:30 PM
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Information Form */}
          <div className="col-span-1 md:col-span-6 lg:col-span-7 flex flex-col justify-center">
            <form className="space-y-12">
              <div className="group relative">
                <label className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant mb-2 block">Full Name</label>
                <input 
                  className="w-full bg-transparent border-0 border-b-2 border-black/10 py-4 focus:ring-0 focus:border-primary-fixed text-2xl font-light placeholder:text-black/20 transition-all duration-300 outline-none" 
                  placeholder="Johnathan Sterling" 
                  type="text"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="group relative">
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant mb-2 block">Email Address</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b-2 border-black/10 py-4 focus:ring-0 focus:border-primary-fixed text-2xl font-light placeholder:text-black/20 transition-all duration-300 outline-none" 
                    placeholder="j.sterling@devantra.com" 
                    type="email"
                  />
                </div>
                <div className="group relative">
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant mb-2 block">Company</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b-2 border-black/10 py-4 focus:ring-0 focus:border-primary-fixed text-2xl font-light placeholder:text-black/20 transition-all duration-300 outline-none" 
                    placeholder="Global Systems" 
                    type="text"
                  />
                </div>
              </div>

              <div className="group relative">
                <label className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant mb-2 block">Project Brief</label>
                <textarea 
                  className="w-full bg-transparent border-0 border-b-2 border-black/10 py-4 focus:ring-0 focus:border-primary-fixed text-2xl font-light placeholder:text-black/20 transition-all duration-300 outline-none resize-none" 
                  placeholder="Tell us about the project you want to build..." 
                  rows="3"
                ></textarea>
              </div>

              <div className="pt-8">
                <button 
                  className="w-full md:w-auto bg-primary-fixed text-white px-12 py-5 rounded-full text-lg font-bold tracking-widest uppercase hover:scale-105 transition-all duration-300 shadow-xl shadow-primary-fixed/20 flex items-center justify-center gap-4 group magnetic-effect" 
                  type="button"
                >
                  Confirm Appointment
                  <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Visual Element */}
      <section className="w-full h-[600px] relative overflow-hidden px-6 md:px-12 mb-24">
        <div className="w-full h-full rounded-2xl overflow-hidden grayscale contrast-125 relative">
          <img 
            className="w-full h-full object-cover" 
            alt="Devantra Studio Architecture" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzA2aKK80RG-dm29YE_F2lkxhMxlTQ01G8di8PYg5R-h5zbOi78RlYKh-u_4Muu5-Ce_XsCLKMUS-5s6x7NR0oEEGrDvCbQGPMZfEvYcdYT9YkIQsHMbDh8ahQptsz7J9qutko3kOclE-W2K3DVtfbwN_YGAcbc7LJbrySK5kvt5tdLEcvZ65Pp0Utah7ueN2r2Zu1hnC7L2Bxrvtf_XZVe-qUURbbDubi0PVQpBK63NPFtq2on3yo9USmLWVWXQ-9Kmf9CLWvtUWK"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-[clamp(4rem,15vw,12rem)] font-black text-white mix-blend-difference tracking-tighter uppercase drop-shadow-2xl">Studio</span>
        </div>
      </section>
    </>
  );
};

export default ScheduleCall;
