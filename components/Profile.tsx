
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { User as UserIcon, Mail, Landmark, Smartphone, Save, ShieldCheck, CreditCard, RefreshCw } from 'lucide-react';

interface ProfileProps {
  user: User;
  onUpdate: (updatedUser: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState<User>(user);
  const [isSaving, setIsSaving] = useState(false);

  // Quan trọng: Đồng bộ lại formData khi prop user thay đổi (đặc biệt sau khi onUpdate hoàn tất)
  useEffect(() => {
    setFormData(user);
    setIsSaving(false);
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    
    setIsSaving(true);
    try {
      await onUpdate(formData);
      // setIsSaving(false) sẽ được gọi trong useEffect khi user prop thay đổi
    } catch (err) {
      console.error("Lỗi khi lưu profile:", err);
      setIsSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto py-4 animate-fadeInUp">
      <div className="border-b border-gray-100 pb-6 mb-8">
        <h2 className="text-3xl font-black text-[#002366]">Hồ sơ cá nhân</h2>
        <p className="text-gray-500 mt-1">Quản lý thông tin thanh toán và bảo mật tài khoản.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <section className="space-y-6">
          <div className="flex items-center space-x-2 text-royal-blue">
            <UserIcon size={20} />
            <h3 className="font-bold text-lg">Thông tin cơ bản</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Họ và tên</label>
              <input 
                type="text" 
                name="name"
                value={formData.name || ''}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue focus:bg-white transition-all font-semibold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email (Không thể đổi)</label>
              <input 
                type="email" 
                value={formData.email || ''}
                disabled
                className="w-full px-5 py-4 bg-gray-100 border border-gray-100 rounded-2xl text-gray-400 cursor-not-allowed font-semibold"
              />
            </div>
          </div>
        </section>

        {/* Bank Info */}
        <section className="space-y-6 pt-6 border-t border-gray-50">
          <div className="flex items-center space-x-2 text-royal-blue">
            <Landmark size={20} />
            <h3 className="font-bold text-lg">Thông tin Ngân hàng</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Tên Ngân hàng</label>
              <input 
                type="text" 
                name="bankName"
                placeholder="VD: Vietcombank"
                value={formData.bankName || ''}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue focus:bg-white transition-all font-semibold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Số tài khoản</label>
              <input 
                type="text" 
                name="bankNumber"
                placeholder="Nhập số tài khoản..."
                value={formData.bankNumber || ''}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue focus:bg-white transition-all font-semibold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Chủ tài khoản</label>
              <input 
                type="text" 
                name="bankHolder"
                placeholder="VIET IN HOA..."
                value={formData.bankHolder || ''}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue focus:bg-white transition-all font-semibold"
              />
            </div>
          </div>
        </section>

        {/* Other Payments */}
        <section className="space-y-6 pt-6 border-t border-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#a50064]">
                <Smartphone size={20} />
                <h3 className="font-bold text-lg">Ví Momo</h3>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Số điện thoại Momo</label>
                <input 
                  type="text" 
                  name="momoNumber"
                  value={formData.momoNumber || ''}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#a50064] focus:bg-white transition-all font-semibold"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-orange-500">
                <CreditCard size={20} />
                <h3 className="font-bold text-lg">Thẻ Garena</h3>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Gmail nhận mã thẻ</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="email" 
                    name="garenaEmail"
                    placeholder="VD: game@gmail.com"
                    value={formData.garenaEmail || ''}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all font-semibold"
                  />
                </div>
                <p className="text-[10px] text-gray-400 italic">Mã thẻ Garena sẽ được gửi vào Gmail này khi bạn tạo lệnh rút thẻ.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="pt-8 flex justify-end">
          <button 
            type="submit"
            disabled={isSaving}
            className={`flex items-center px-8 py-4 bg-royal-blue text-white rounded-2xl font-black shadow-xl hover:shadow-2xl hover:brightness-110 transition-all transform active:scale-95 ${isSaving ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isSaving ? (
              <>
                <RefreshCw size={20} className="mr-2 animate-spin" /> ĐANG LƯU...
              </>
            ) : (
              <>
                <Save size={20} className="mr-2" /> LƯU THÔNG TIN
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
