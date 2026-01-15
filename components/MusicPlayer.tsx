
import React, { useState, useEffect } from 'react';
import { Disc, X, Volume2, Music } from 'lucide-react';

interface MusicPlayerProps {
  embedUrl: string;
  isEnabled: boolean;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ embedUrl, isEnabled }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedState = localStorage.getItem('music_player_open');
    if (savedState === 'true') setIsOpen(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('music_player_open', isOpen.toString());
  }, [isOpen]);

  if (!isEnabled) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[100] flex items-end">
      {/* Nút bấm Đĩa Than (Vinyl Style) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-16 h-16 bg-[#111] rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.3)] border-4 border-royal-blue flex items-center justify-center transition-all duration-700 hover:scale-110 active:scale-95 group z-20 ${isOpen ? 'rotate-[360deg] opacity-0 pointer-events-none' : 'rotate-0 opacity-100'}`}
      >
        {/* Vinyl Grooves Texture Simulation */}
        <div className="absolute inset-1 rounded-full border border-white/5 pointer-events-none"></div>
        <div className="absolute inset-2 rounded-full border border-white/5 pointer-events-none"></div>
        <div className="absolute inset-3 rounded-full border border-white/5 pointer-events-none"></div>
        
        <div className="absolute inset-0 bg-blue-600/10 rounded-full animate-ping opacity-20 group-hover:opacity-40"></div>
        
        <div className="relative w-full h-full flex items-center justify-center">
            <Disc size={28} className="text-royal-blue animate-[spin_6s_linear_infinite]" />
            {/* Center Hole */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-royal-blue rounded-full shadow-[0_0_10px_rgba(0,35,102,0.8)]"></div>
        </div>

        <div className="absolute -top-12 left-0 bg-royal-blue text-white text-[10px] font-black px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-2xl border border-white/10 uppercase tracking-[0.2em] transform translate-y-2 group-hover:translate-y-0">
          Music Relax 🎵
        </div>
      </button>

      {/* Khung trình phát SoundCloud (Slide-in) */}
      <div 
        className={`absolute bottom-0 left-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] transform origin-bottom-left ${
          isOpen ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-[110%] opacity-0 scale-90 pointer-events-none'
        }`}
      >
        <div className="bg-white/90 backdrop-blur-3xl border border-white/50 p-4 rounded-[36px] shadow-[0_40px_100px_rgba(0,35,102,0.25)] w-[340px] relative">
          
          {/* Header */}
          <div className="flex items-center justify-between px-3 mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-royal-blue/10 rounded-xl flex items-center justify-center">
                <Music size={16} className="text-royal-blue animate-pulse" />
              </div>
              <div>
                <span className="block text-[11px] font-black text-royal-blue uppercase tracking-widest leading-none">Hệ thống âm thanh</span>
                <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1">Modern Classic Mode</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-red-50 hover:text-red-500 rounded-full text-gray-400 transition-all active:scale-90"
            >
              <X size={18} />
            </button>
          </div>

          {/* Iframe SoundCloud Wrapper */}
          <div className="rounded-[24px] overflow-hidden border border-gray-100 shadow-inner bg-slate-50 relative group/iframe">
            <iframe 
              width="100%" 
              height="166" 
              scrolling="no" 
              frameBorder="no" 
              allow="autoplay" 
              className="grayscale-[0.2] group-hover/iframe:grayscale-0 transition-all duration-700"
              src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(embedUrl)}&color=%23002366&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false`}
            ></iframe>
          </div>

          {/* Footer Decoration */}
          <div className="mt-4 flex items-center justify-between px-2">
             <Volume2 size={16} className="text-royal-blue/30" />
             <div className="flex space-x-1">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className={`w-1 bg-royal-blue/10 rounded-full transition-all duration-500 ${isOpen ? 'h-3 animate-pulse' : 'h-1'}`} style={{ animationDelay: `${i*150}ms` }}></div>
                ))}
             </div>
             <div className="text-[9px] font-black text-royal-blue/20 uppercase tracking-widest">KiemTienLink.vn</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
