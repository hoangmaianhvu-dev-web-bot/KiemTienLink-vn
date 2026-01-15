
import React from 'react';
import { Task } from '../types';
import { X, ShieldAlert, Zap, AlertCircle, Info, ChevronRight, Globe, FileText } from 'lucide-react';

interface TaskDetailModalProps {
  task: Task;
  onClose: () => void;
  onStart: () => void;
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ task, onClose, onStart }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
      {/* Nền background phía dưới đã được loại bỏ để thông báo trông thực sự nổi trên trang */}
      <div className="fixed inset-0" onClick={onClose}></div>
      
      {/* Lia Tâm Container */}
      <div className="relative w-full max-w-2xl bg-[#001a4d] rounded-[40px] shadow-[0_20px_100px_rgba(0,0,0,0.5),0_0_60px_rgba(37,99,235,0.2)] overflow-hidden animate-fadeInUp border border-blue-500/30 z-10">
        
        {/* Light Sweep Effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 -left-[100%] w-[200%] h-full bg-gradient-to-r from-transparent via-blue-400/10 to-transparent skew-x-[-20deg] animate-[sweep_3s_infinite]"></div>
          {/* Radial Center Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.15)_0%,_transparent_70%)]"></div>
        </div>

        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-blue-300/50 hover:text-white transition-colors z-20">
          <X size={28} />
        </button>

        <div className="relative p-10 space-y-8 z-10">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center px-4 py-1.5 bg-blue-600/20 text-blue-400 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/30">
              <Zap size={14} className="mr-2" /> Thông tin nhiệm vụ
            </div>
            <h2 className="text-4xl font-black text-white leading-tight">{task.title}</h2>
            <div className="text-3xl font-black text-emerald-400">+{task.price.toLocaleString()}đ</div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <SpecBox icon={<Globe size={18} />} label="Nguồn" value={task.source || 'Hệ thống'} />
            <SpecBox icon={<Zap size={18} />} label="Loại" value="Vượt Link" />
            <SpecBox icon={<FileText size={18} />} label="Giới hạn" value={`${task.maxDaily} lượt`} />
            <SpecBox icon={<ShieldAlert size={18} />} label="Bảo mật" value="SSL 256bit" />
          </div>

          {/* Rules & Instructions */}
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
              <h4 className="flex items-center text-sm font-black text-blue-400 uppercase tracking-widest">
                <Info size={16} className="mr-2" /> Quy định & Hướng dẫn
              </h4>
              <ul className="space-y-3">
                {task.rules?.map((rule, idx) => (
                  <li key={idx} className="flex items-start text-sm text-slate-300 font-medium">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-3 shrink-0"></span>
                    {rule}
                  </li>
                )) || (
                  <>
                    <li className="flex items-start text-sm text-slate-300 font-medium leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-3 shrink-0"></span>
                      Không sử dụng VPN, Proxy hoặc trình duyệt ẩn danh để vượt link.
                    </li>
                    <li className="flex items-start text-sm text-slate-300 font-medium leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-3 shrink-0"></span>
                      Thời gian tối thiểu để hoàn thành là 45 giây. Hoàn thành quá nhanh sẽ bị khóa acc.
                    </li>
                  </>
                )}
              </ul>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl flex items-start">
              <AlertCircle size={20} className="text-amber-500 mr-3 mt-0.5 shrink-0" />
              <p className="text-[11px] text-amber-200 font-bold uppercase tracking-wide leading-relaxed">
                Cảnh báo: Mọi hành vi dùng Tool/Auto Click sẽ bị hệ thống phát hiện tự động và cấm rút tiền vĩnh viễn mà không cần báo trước.
              </p>
            </div>
          </div>

          {/* Actions */}
          <button 
            onClick={onStart}
            className="group relative w-full py-5 bg-blue-600 text-white rounded-[24px] font-black text-lg overflow-hidden transition-all hover:scale-[1.02] active:scale-95 shadow-[0_10px_30px_rgba(37,99,235,0.4)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-center uppercase tracking-[0.2em]">
              Bắt đầu ngay <ChevronRight size={22} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

const SpecBox = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="bg-white/5 border border-white/5 p-4 rounded-2xl text-center flex flex-col items-center hover:bg-white/10 transition-colors">
    <div className="text-blue-400 mb-2">{icon}</div>
    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-xs font-black text-white uppercase">{value}</p>
  </div>
);

export default TaskDetailModal;
