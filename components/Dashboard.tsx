
import React from 'react';
import { User } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Wallet, TrendingUp, CheckCircle, ExternalLink, ShieldCheck, Trophy } from 'lucide-react';
import { chartData } from '../mockData';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="space-y-6 md:space-y-8 animate-fadeIn">
      {/* Welcome & Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-[#002366] leading-tight">Xin chào, {user.name.split(' ')[0]}!</h1>
          <p className="text-gray-500 mt-1 text-sm font-medium italic">Ngày mới tốt lành, hãy làm nhiệm vụ ngay!</p>
        </div>
        <div className="flex flex-wrap gap-2 md:gap-4 w-full sm:w-auto">
          <div className="flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-yellow-50 text-yellow-700 border border-yellow-100 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest shadow-sm">
            <Trophy size={14} className="mr-2" />
            {user.isVIP ? 'VIP Member' : 'Standard'}
          </div>
          <div className="flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-green-50 text-green-700 border border-green-100 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest shadow-sm">
            <ShieldCheck size={14} className="mr-2" />
            Verified
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-center mb-4">
            <div className="p-3 bg-blue-50 text-[#002366] rounded-xl group-hover:scale-110 transition-transform">
              <Wallet size={20} />
            </div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Số dư</span>
          </div>
          <p className="text-2xl md:text-3xl font-black text-[#002366]">{user.balance.toLocaleString()}đ</p>
          <div className="mt-4 pt-4 border-t border-gray-50 text-[11px] text-blue-600 font-black uppercase tracking-widest cursor-pointer hover:underline flex items-center">
            Rút tiền ngay <ExternalLink size={12} className="ml-1" />
          </div>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-center mb-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl group-hover:scale-110 transition-transform">
              <TrendingUp size={20} />
            </div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tổng thu nhập</span>
          </div>
          <p className="text-2xl md:text-3xl font-black text-green-600">{user.totalEarnings.toLocaleString()}đ</p>
          <p className="mt-4 text-[11px] text-gray-400 font-bold uppercase tracking-widest">Tăng 12% tháng này</p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group sm:col-span-2 lg:col-span-1">
          <div className="flex justify-between items-center mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl group-hover:scale-110 transition-transform">
              <CheckCircle size={20} />
            </div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Hoàn thành</span>
          </div>
          <p className="text-2xl md:text-3xl font-black text-purple-600">{user.tasksCompleted}</p>
          <p className="mt-4 text-[11px] text-gray-400 font-bold uppercase tracking-widest">Tuyệt vời!</p>
        </div>
      </div>

      {/* Chart & Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 bg-white p-5 md:p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <h3 className="text-sm md:text-lg font-black text-[#002366] mb-6 flex items-center uppercase tracking-widest">
            <TrendingUp size={18} className="mr-2 text-royal-blue" />
            Biểu đồ thu nhập (7 ngày)
          </h3>
          <div className="h-[250px] md:h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 700 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontWeight: 800 }}
                  formatter={(value: any) => [`${value.toLocaleString()}đ`, '']}
                />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#2563eb" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: '#fbbf24', strokeWidth: 2, stroke: '#fff' }} 
                  activeDot={{ r: 8, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:gap-6">
          <div className="bg-royal-blue p-6 md:p-8 rounded-[32px] text-white relative overflow-hidden group flex-grow min-h-[180px]">
            <div className="absolute -top-10 -right-10 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-500">
              <Trophy size={150} />
            </div>
            <div className="relative z-10 space-y-3">
              <h4 className="font-black text-xl md:text-2xl uppercase tracking-tight">Sự kiện Đua Top</h4>
              <p className="text-blue-100 text-xs md:text-sm font-medium leading-relaxed">Nhận ngay 1.000.000đ cho người dẫn đầu tuần này!</p>
              <button className="bg-white text-blue-600 px-6 py-2.5 rounded-xl text-[11px] font-black shadow-lg hover:bg-blue-50 transition-all uppercase tracking-widest">
                Xem chi tiết
              </button>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-[32px] border border-gray-100 shadow-sm border-l-8 border-yellow-400 group">
            <h4 className="font-black text-gray-800 text-base mb-2 uppercase tracking-tight">Nhiệm vụ VIP 🔥</h4>
            <p className="text-gray-500 text-xs font-medium mb-4 leading-relaxed">Tỉ lệ trả thưởng cao gấp 3 lần bình thường cho tài khoản VIP.</p>
            <button className="text-[#002366] font-black text-[11px] flex items-center hover:translate-x-1 transition-transform uppercase tracking-widest">
              Kiểm tra ngay <ExternalLink size={14} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
