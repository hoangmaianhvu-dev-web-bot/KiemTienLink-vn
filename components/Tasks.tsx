
import React, { useState, useEffect } from 'react';
import { Task, AppView } from '../types';
import { ExternalLink, CheckCircle2, HelpCircle, Info, Clock, ArrowRight, Timer } from 'lucide-react';

interface TasksProps {
  tasks: Task[];
  onComplete: (id: string) => void;
  onViewChange: (view: AppView) => void;
  completedToday: number;
  earnedToday: number;
}

const Tasks: React.FC<TasksProps> = ({ tasks, onComplete, onViewChange, completedToday, earnedToday }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);
      
      const diff = midnight.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6 md:space-y-10 animate-fadeInUp">
      {/* Header with Stats & Countdown */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-[#002366] leading-tight">Nhiệm vụ có sẵn</h2>
          <p className="text-gray-500 font-medium text-xs md:text-sm mt-1">Càng làm nhiều, thu nhập càng cao.</p>
        </div>
        
        <div className="grid grid-cols-2 sm:flex items-center bg-gray-50 border border-gray-100 rounded-2xl p-1 gap-1 w-full sm:w-auto shadow-inner">
          <div className="px-3 py-2 bg-white rounded-xl text-center min-w-[80px] sm:min-w-[100px] shadow-sm">
            <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Hôm nay</p>
            <p className="text-xs md:text-sm font-black text-[#002366]">{completedToday}</p>
          </div>
          <div className="px-3 py-2 bg-white rounded-xl text-center min-w-[80px] sm:min-w-[100px] shadow-sm">
            <p className="text-[9px] font-black text-green-400 uppercase tracking-widest">Nhận được</p>
            <p className="text-xs md:text-sm font-black text-green-600">{earnedToday}đ</p>
          </div>
          <div className="col-span-2 px-3 py-2 bg-white rounded-xl text-center min-w-full sm:min-w-[120px] shadow-sm mt-1 sm:mt-0">
            <p className="text-[9px] font-black text-amber-500 uppercase tracking-widest flex items-center justify-center">
              <Timer size={10} className="mr-1" /> Reset sau
            </p>
            <p className="text-xs md:text-sm font-black text-slate-700 font-mono tracking-tighter">{timeLeft}</p>
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {tasks.map((task) => (
          <div 
            key={task.id} 
            className={`relative bg-white border border-gray-100 rounded-[28px] md:rounded-[32px] p-6 md:p-8 shadow-sm transition-all duration-300 group flex flex-col h-full 
              ${task.remaining > 0 ? 'hover:shadow-xl hover:-translate-y-1' : 'grayscale'}`}
          >
            {/* Price Tag */}
            <div className="absolute top-6 md:top-8 right-6 md:right-8 text-right">
              <p className="text-xl md:text-2xl font-black text-royal-blue leading-none">{task.price}đ</p>
              <p className="text-[9px] font-bold text-gray-400 uppercase mt-1 tracking-tighter">/ lượt</p>
            </div>

            {/* Icon */}
            <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-royal-blue mb-5 md:mb-6 shadow-inner">
              <ExternalLink size={24} className="md:w-7 md:h-7" />
            </div>

            {/* Content */}
            <div className="flex-grow space-y-2 md:space-y-3 mb-6 md:mb-8">
              <h3 className="text-lg md:text-xl font-black text-gray-800 leading-tight line-clamp-1">{task.title}</h3>
              <div className="flex items-center space-x-2">
                 <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${task.remaining > 0 ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-gray-50 text-gray-400 border-gray-100'}`}>
                   Còn {task.remaining}
                 </span>
                 <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Giới hạn {task.maxDaily}</span>
              </div>
              <p className="text-xs md:text-sm text-gray-500 font-medium leading-relaxed pt-1">
                Nhấn link, đợi 15s và vượt mã xác nhận để nhận quà.
              </p>
              
              <ul className="space-y-1.5 pt-2">
                <li className="flex items-center text-[11px] font-bold text-green-600 uppercase tracking-tighter">
                  <CheckCircle2 size={12} className="mr-1.5 shrink-0" /> Nhanh gọn 2p
                </li>
                <li className="flex items-center text-[11px] font-bold text-blue-400 uppercase tracking-tighter">
                  <Clock size={12} className="mr-1.5 shrink-0" /> Reset 0:00
                </li>
              </ul>
            </div>

            {/* Button */}
            <button 
              onClick={() => task.remaining > 0 && onComplete(task.id)}
              disabled={task.remaining === 0}
              className={`w-full py-3.5 md:py-4 rounded-2xl font-black text-xs md:text-sm flex items-center justify-center transition-all shadow-lg uppercase tracking-widest
                ${task.remaining > 0 
                  ? 'bg-royal-blue text-white hover:bg-blue-700 active:scale-95 shadow-blue-900/10' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'}`}
            >
              {task.remaining > 0 ? 'Làm ngay' : 'Hết lượt'} <ExternalLink size={16} className="ml-2" />
            </button>
          </div>
        ))}
      </div>

      {/* Referral Banner */}
      <div className="bg-[#eff6ff] rounded-[32px] md:rounded-[48px] p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12 relative overflow-hidden shadow-inner">
        <div className="flex-1 space-y-4 md:space-y-6 z-10 text-center md:text-left">
          <h3 className="text-2xl md:text-4xl font-black text-[#002366] leading-tight uppercase tracking-tighter">Kiếm tiền thụ động 🚀</h3>
          <p className="text-blue-700 font-medium text-sm md:text-lg leading-relaxed max-w-xl">
            Nhận <span className="font-black text-royal-blue">15% hoa hồng</span> trọn đời khi giới thiệu bạn bè tham gia hệ thống.
          </p>
          <button 
            onClick={() => onViewChange(AppView.INTRO)}
            className="w-full sm:w-auto px-8 py-4 bg-royal-blue text-white rounded-2xl font-black text-xs md:text-sm shadow-xl shadow-blue-900/10 hover:scale-105 transition-all flex items-center justify-center uppercase tracking-widest"
          >
            Lấy mã giới thiệu <ArrowRight size={18} className="ml-2" />
          </button>
        </div>
        
        <div className="hidden sm:block w-full md:w-1/3 z-10">
          <div className="bg-white p-2 rounded-[32px] shadow-2xl rotate-2 border border-blue-50">
            <img 
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600" 
              alt="MMO Tips" 
              className="rounded-[24px] w-full h-40 md:h-48 object-cover"
            />
          </div>
        </div>

        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200 rounded-full blur-2xl opacity-30"></div>
      </div>
    </div>
  );
};

export default Tasks;
