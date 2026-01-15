
import React from 'react';
import { Users, DollarSign, CheckCircle, MousePointer2, PlayCircle, ArrowRight, TrendingUp } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="flex flex-col relative bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="lg:w-1/2 space-y-8 animate-fadeInUp">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
              <span className="mr-2">⚡</span> Nền tảng MMO Uy Tín & Trả Thưởng Cao Nhất 2026
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1]">
              Kiếm tiền trực tuyến<br />
              <span className="text-blue-600">Cực kỳ đơn giản.</span>
            </h1>
            <p className="text-slate-500 text-lg leading-relaxed max-w-lg font-medium">
              Tham gia vào mạng lưới hơn 50,000 người dùng tích cực. Vượt link, làm nhiệm vụ và rút tiền về tài khoản ngân hàng của bạn chỉ trong vài phút.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onGetStarted}
                className="px-10 py-5 bg-blue-600 text-white rounded-xl font-black text-sm shadow-xl shadow-blue-200 hover:scale-105 transition-all flex items-center justify-center uppercase tracking-wider"
              >
                Tham gia ngay <ArrowRight size={18} className="ml-2" />
              </button>
              <button className="px-8 py-5 bg-slate-50 text-slate-700 rounded-xl font-black text-sm hover:bg-slate-100 transition-all flex items-center justify-center uppercase tracking-wider border border-slate-100">
                <PlayCircle size={20} className="mr-2 text-slate-400" /> Xem Hướng Dẫn
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 relative animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <div className="relative bg-white p-4 rounded-[48px] shadow-2xl border border-slate-50">
              <img 
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-[36px] w-full h-[450px] object-cover" 
                alt="Workspace" 
              />
              <div className="absolute -top-10 -right-6 bg-emerald-50 p-6 rounded-[32px] shadow-2xl border border-emerald-100 animate-float w-44">
                <div className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center mb-3"><TrendingUp size={20} /></div>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Tiền thưởng</p>
                <p className="text-2xl font-black text-slate-900 leading-none">+12,500đ</p>
                <p className="text-[8px] text-emerald-400 font-bold mt-2">Vừa nhận bởi user_88</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards Section */}
      <section className="bg-slate-50/50 py-24 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard icon={<Users className="text-blue-500" />} label="Tổng người dùng" value="54,203" />
          <StatCard icon={<DollarSign className="text-emerald-500" />} label="Đã thanh toán" value="1.2B VNĐ" />
          <StatCard icon={<CheckCircle className="text-indigo-500" />} label="Nhiệm vụ hàng ngày" value="10,000+" />
          <StatCard icon={<MousePointer2 className="text-orange-500" />} label="Lượt click tháng" value="2.5M" />
        </div>
      </section>
    </div>
  );
};

const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="bg-white p-10 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group text-center flex flex-col items-center">
    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">{icon}</div>
    <p className="text-3xl font-black text-slate-900 mb-2">{value}</p>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
  </div>
);

export default LandingPage;
