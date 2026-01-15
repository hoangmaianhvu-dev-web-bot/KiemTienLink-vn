
import React, { useState } from 'react';
import { Lock, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

const Security: React.FC = () => {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto py-8 animate-fadeInUp">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-blue-50 text-royal-blue rounded-3xl flex items-center justify-center mx-auto mb-4">
          <ShieldCheck size={32} />
        </div>
        <h2 className="text-3xl font-black text-[#002366]">Bảo mật tài khoản</h2>
        <p className="text-gray-500 mt-2">Đổi mật khẩu định kỳ để bảo vệ số dư của bạn.</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
        {success ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Cập nhật thành công!</h3>
            <p className="text-gray-500">Mật khẩu của bạn đã được thay đổi.</p>
          </div>
        ) : (
          <form onSubmit={handleUpdatePassword} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Mật khẩu hiện tại</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue focus:bg-white transition-all font-semibold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Mật khẩu mới</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="Tối thiểu 8 ký tự"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue focus:bg-white transition-all font-semibold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Xác nhận mật khẩu mới</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="Nhập lại mật khẩu mới"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue focus:bg-white transition-all font-semibold"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-4 bg-royal-blue text-white rounded-2xl font-black text-lg shadow-xl hover:shadow-2xl hover:brightness-110 transition-all flex items-center justify-center transform active:scale-95
                ${loading ? 'opacity-70 cursor-wait' : ''}`}
            >
              {loading ? 'Đang cập nhật...' : 'CẬP NHẬT MẬT KHẨU'}
              {!loading && <ArrowRight size={20} className="ml-2" />}
            </button>
          </form>
        )}
      </div>

      <div className="mt-8 p-6 bg-yellow-50 border border-yellow-100 rounded-2xl flex items-start">
        <ShieldCheck size={20} className="text-yellow-600 mr-3 mt-0.5" />
        <p className="text-xs text-yellow-700 leading-relaxed font-medium">
          Mẹo bảo mật: Không nên sử dụng mật khẩu giống với các website khác. Hãy sử dụng kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt.
        </p>
      </div>
    </div>
  );
};

export default Security;
