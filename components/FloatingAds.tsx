
import React from 'react';

const FloatingAds: React.FC = () => {
  return (
    <>
      {/* Left Ad Banner */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden 2xl:block animate-fadeInLeft">
        <div className="w-56 bg-white rounded-[32px] shadow-2xl border border-slate-50 overflow-hidden flex flex-col items-center p-2 pb-6 group">
          <div className="w-full h-80 relative overflow-hidden rounded-[24px] mb-4">
             <img 
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=400" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              alt="Hot Event" 
            />
            <div className="absolute inset-0 bg-blue-900/40"></div>
            <div className="absolute top-4 left-4 bg-blue-600 text-white text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest">SỰ KIỆN HOT</div>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase text-center mb-1">Quảng Cáo Tài Trợ</p>
          <button className="text-[11px] font-black text-blue-600 uppercase hover:underline">Tìm hiểu thêm</button>
        </div>
      </div>

      {/* Right Ad Banner */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden 2xl:block animate-fadeInRight">
        <div className="w-56 bg-white rounded-[32px] shadow-2xl border border-slate-50 overflow-hidden flex flex-col items-center p-2 pb-6 group">
          <div className="w-full h-80 relative overflow-hidden rounded-[24px] mb-4">
             <img 
              src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=400" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              alt="Partner" 
            />
            <div className="absolute inset-0 bg-indigo-900/40"></div>
            <div className="absolute top-4 right-4 bg-indigo-600 text-white text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest text-right">ĐỐI TÁC UY TÍN</div>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase text-center mb-1">Quảng Cáo Tài Trợ</p>
          <button className="text-[11px] font-black text-indigo-600 uppercase hover:underline">Tìm hiểu thêm</button>
        </div>
      </div>
    </>
  );
};

export default FloatingAds;
