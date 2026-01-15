
import React from 'react';
import { Bot } from 'lucide-react';

interface AdminRobotProps {
  onClick: () => void;
}

const AdminRobot: React.FC<AdminRobotProps> = ({ onClick }) => {
  return (
    <div 
      className="fixed bottom-6 right-6 z-50 animate-bounce cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative">
        <div className="absolute -top-12 right-0 bg-black text-white text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl">
          Xin chào Admin! <br/> Nhấn để mở Bảng điều khiển
        </div>
        <div className="w-14 h-14 bg-gray-900 rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-royal-blue hover:scale-110 transition-transform">
          <Bot size={28} />
        </div>
        <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default AdminRobot;
