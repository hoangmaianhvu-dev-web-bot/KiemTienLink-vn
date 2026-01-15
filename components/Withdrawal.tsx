
import React, { useState } from 'react';
import { PayoutRequest, User } from '../types';
import { sendLog } from '../lib/supabase';
import { Landmark, Smartphone, Info, History, Clock, CheckCircle2, XCircle, CreditCard, Zap, ChevronRight, AlertCircle, Globe, ShieldCheck, FileText } from 'lucide-react';

interface WithdrawalProps {
  user: User;
  history: PayoutRequest[];
  onSubmit: (amount: number, method: 'Bank' | 'Momo' | 'Garena') => void;
}

const Withdrawal: React.FC<WithdrawalProps> = ({ user, history, onSubmit }) => {
  const [amount, setAmount] = useState<string>('');
  const [method, setMethod] = useState<'Bank' | 'Momo' | 'Garena'>('Bank');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const validatePaymentInfo = () => {
    if (method === 'Bank') {
      return !!(user.bankName && user.bankNumber && user.bankHolder);
    } else if (method === 'Momo') {
      return !!user.momoNumber;
    } else if (method === 'Garena') {
      return !!user.garenaEmail;
    }
    return false;
  };

  const handlePreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(amount);
    
    if (isNaN(val) || val < 10000) {
      return alert('Số tiền rút tối thiểu là 10.000đ');
    }
    
    if (val > user.balance) {
      return alert('Số dư của bạn không đủ để thực hiện giao dịch này');
    }

    if (!validatePaymentInfo()) {
      return alert('Vui lòng vào mục "Hồ sơ cá nhân" để cập nhật đầy đủ thông tin thanh toán cho phương thức này trước khi rút!');
    }

    setShowConfirmModal(true);
  };

  const handleFinalConfirm = async () => {
    const val = parseInt(amount);
    
    // Gửi log lên Supabase trước khi thực hiện logic local
    await sendLog(`Người dùng ${user.name} (ID: ${user.id}) yêu cầu rút ${val.toLocaleString()}đ qua ${method}`);
    
    onSubmit(val, method);
    setAmount('');
    setShowConfirmModal(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return <Clock size={14} className="text-yellow-500" />;
      case 'Success': return <CheckCircle2 size={14} className="text-green-500" />;
      case 'Rejected': return <XCircle size={14} className="text-red-500" />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 md:gap-12 animate-fadeInUp">
      {/* Form Section */}
      <div className="flex-1 space-y-6 md:space-y-8">
        <div className="border-b border-gray-100 pb-4">
          <h2 className="text-2xl md:text-3xl font-black text-[#002366] leading-tight uppercase tracking-tighter">Rút tiền</h2>
          <p className="text-gray-400 text-xs md:text-sm font-medium mt-1 uppercase tracking-widest">Hệ thống xử lý tự động trong 24h.</p>
        </div>

        <div className="bg-blue-600 p-6 md:p-8 rounded-[32px] text-white shadow-xl shadow-blue-900/10 flex items-center justify-between relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
             <Landmark size={120} />
           </div>
           <div className="relative z-10">
            <p className="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em] mb-2">Số dư hiện tại</p>
            <p className="text-3xl md:text-4xl font-black">{user.balance.toLocaleString()}đ</p>
          </div>
          <button 
            type="button"
            className="relative z-10 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-[10px] font-black uppercase px-4 py-2 rounded-xl transition-all border border-white/20 shadow-lg"
            onClick={() => setAmount(user.balance.toString())}
          >
            Tất cả
          </button>
        </div>

        <form onSubmit={handlePreSubmit} className="space-y-6 md:space-y-8">
          <div className="space-y-4">
            <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">Phương thức thanh toán</label>
            <div className="grid grid-cols-3 gap-2 md:gap-4">
              <MethodBtn active={method === 'Bank'} icon={Landmark} label="Bank" onClick={() => setMethod('Bank')} color="blue" />
              <MethodBtn active={method === 'Momo'} icon={Smartphone} label="Momo" onClick={() => setMethod('Momo')} color="pink" />
              <MethodBtn active={method === 'Garena'} icon={CreditCard} label="Thẻ" onClick={() => setMethod('Garena')} color="orange" />
            </div>
          </div>

          <div className="p-5 bg-gray-50 border border-gray-100 rounded-[24px] space-y-3 shadow-inner">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
               <Info size={14} className="mr-2" /> Thông tin thụ hưởng:
            </p>
            <div className="text-sm font-black text-[#002366] leading-relaxed">
              {method === 'Bank' ? (user.bankNumber ? `${user.bankName} - ${user.bankNumber} (${user.bankHolder})` : 'Chưa liên kết Bank') :
               method === 'Momo' ? (user.momoNumber ? `Momo: ${user.momoNumber}` : 'Chưa liên kết Momo') :
               (user.garenaEmail ? `Email: ${user.garenaEmail}` : 'Chưa nhập Gmail')}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">Số tiền rút</label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Số tiền tối thiểu 10.000đ"
                className="w-full px-6 py-5 bg-white border border-gray-100 rounded-[24px] focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-black text-xl md:text-2xl text-[#002366] shadow-sm"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-gray-300 text-lg">đ</span>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-royal-blue text-white rounded-[24px] font-black text-sm md:text-base shadow-xl shadow-blue-900/20 hover:scale-[1.02] transition-all active:scale-95 uppercase tracking-[0.2em]"
          >
            GỬI YÊU CẦU RÚT TIỀN
          </button>
        </form>
      </div>

      {/* History Sidebar */}
      <div className="w-full lg:w-[400px] space-y-6">
        <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
          <h2 className="text-xl font-black text-[#002366] flex items-center uppercase tracking-tighter">
            <History size={20} className="mr-2" /> Lịch sử
          </h2>
        </div>

        <div className="space-y-4 max-h-[500px] md:max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
          {history.length > 0 ? history.map((p) => (
            <div key={p.id} className="p-5 bg-white border border-gray-100 rounded-[24px] shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-black text-[#002366] text-lg">{p.amount.toLocaleString()}đ</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mt-1 tracking-widest">{p.method} • {p.timestamp.split(' ')[0]}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border flex items-center space-x-1.5 ${
                  p.status === 'Success' ? 'bg-green-50 text-green-600 border-green-100' :
                  p.status === 'Pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' : 'bg-red-50 text-red-600 border-red-100'
                }`}>
                  {getStatusIcon(p.status)}
                  <span>{p.status}</span>
                </div>
              </div>
              {p.reason && (
                <div className="text-[10px] text-red-500 font-bold bg-red-50 p-2 rounded-xl mt-2 border border-red-100 leading-relaxed uppercase tracking-tight">
                  Lỗi: {p.reason}
                </div>
              )}
            </div>
          )) : (
            <div className="py-20 text-center text-gray-400 font-bold uppercase tracking-widest text-xs border-2 border-dashed border-gray-100 rounded-[32px]">Chưa có giao dịch.</div>
          )}
        </div>
      </div>

      {/* Withdrawal Confirmation Modal - TASK STYLE */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="fixed inset-0" onClick={() => setShowConfirmModal(false)}></div>
          
          <div className="relative w-full max-w-xl bg-[#001438] rounded-[48px] shadow-[0_0_120px_rgba(37,99,235,0.4)] border border-blue-500/20 overflow-hidden animate-zoomIn z-10">
            
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.18)_0%,_transparent_75%)]"></div>
              <div className="absolute top-0 -left-[100%] w-[200%] h-full bg-gradient-to-r from-transparent via-blue-400/5 to-transparent skew-x-[-25deg] animate-[sweep_4s_infinite] z-20"></div>
            </div>

            <button onClick={() => setShowConfirmModal(false)} className="absolute top-8 right-8 p-2 text-blue-300/30 hover:text-white transition-colors z-30">
              <XCircle size={32} />
            </button>

            <div className="relative p-10 md:p-14 space-y-10 z-10 text-center">
              <div className="flex justify-center">
                <div className="inline-flex items-center px-6 py-2 bg-[#001d4a] border border-blue-500/30 rounded-full">
                  <Zap size={14} className="text-blue-400 mr-2.5" />
                  <span className="text-[10px] font-black text-blue-300 uppercase tracking-[0.4em]">Xác nhận rút tiền</span>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-white text-4xl md:text-5xl font-black uppercase tracking-tight">
                  {method === 'Bank' ? 'Rút Ngân Hàng' : method === 'Momo' ? 'Rút Ví Momo' : 'Rút Thẻ Garena'}
                </h2>
                <div className="text-[#34d399] text-5xl md:text-6xl font-black italic tracking-tighter drop-shadow-[0_0_25px_rgba(52,211,153,0.4)]">
                  +{parseInt(amount).toLocaleString()}đ
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <SpecBox icon={<Globe size={18} />} label="NGUỒN" value="HỆ THỐNG" />
                <SpecBox icon={<Zap size={18} />} label="LOẠI" value="THANH TOÁN" />
                <SpecBox icon={<FileText size={18} />} label="XỬ LÝ" value="MAX 24H" />
                <SpecBox icon={<ShieldCheck size={18} />} label="BẢO MẬT" value="SSL 256BIT" />
              </div>

              <div className="space-y-5">
                <div className="bg-[#001d4a]/40 border border-blue-500/20 rounded-[32px] p-8 text-left backdrop-blur-sm">
                  <h4 className="flex items-center text-xs font-black text-blue-400 uppercase tracking-[0.2em] mb-4">
                    <Info size={18} className="mr-3" /> QUY ĐỊNH & HƯỚNG DẪN
                  </h4>
                  <ul className="space-y-4">
                    <li className="flex items-start text-xs md:text-sm text-slate-300 font-bold leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-4 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                      Tiền sẽ được thanh toán tự động trong 24h.
                    </li>
                    <li className="flex items-start text-xs md:text-sm text-slate-300 font-bold leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-4 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                      Mọi hành vi gian lận sẽ bị khóa tài khoản vĩnh viễn.
                    </li>
                  </ul>
                </div>

                <div className="bg-[#fbbf24]/5 border border-[#fbbf24]/20 p-5 rounded-2xl flex items-start text-left">
                  <AlertCircle size={22} className="text-[#fbbf24] mr-4 mt-0.5 shrink-0" />
                  <p className="text-[10px] md:text-[11px] text-[#fde68a] font-black uppercase tracking-wider leading-relaxed">
                    THÔNG TIN: {method === 'Bank' ? `${user.bankName} - ${user.bankNumber} (${user.bankHolder})` : method === 'Momo' ? user.momoNumber : user.garenaEmail}
                  </p>
                </div>
              </div>

              <button 
                onClick={handleFinalConfirm}
                className="group relative w-full py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-[28px] font-black text-lg overflow-hidden transition-all hover:scale-[1.02] active:scale-95 shadow-[0_20px_50px_rgba(37,99,235,0.4)] border border-blue-400/20"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center uppercase tracking-[0.2em]">
                  GỬI YÊU CẦU NGAY <ChevronRight size={24} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MethodBtn = ({ active, icon: Icon, label, onClick, color }: any) => {
  const styles: any = {
    blue: active ? 'bg-blue-600 text-white shadow-blue-900/20' : 'bg-white text-gray-400 border-gray-100 hover:border-blue-200',
    pink: active ? 'bg-[#a50064] text-white shadow-pink-900/20' : 'bg-white text-gray-400 border-gray-100 hover:border-pink-200',
    orange: active ? 'bg-orange-500 text-white shadow-orange-900/20' : 'bg-white text-gray-400 border-gray-100 hover:border-orange-200',
  };
  return (
    <button type="button" onClick={onClick} className={`flex flex-col items-center justify-center p-4 rounded-[24px] border shadow-sm transition-all flex-grow h-24 md:h-28 ${styles[color]}`}>
      <Icon size={24} className="mb-2" />
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </button>
  );
};

const SpecBox = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="bg-[#001d4a]/60 border border-blue-500/10 p-4 rounded-[24px] text-center flex flex-col items-center hover:bg-blue-500/10 transition-all group">
    <div className="text-blue-400 mb-2.5 group-hover:scale-110 transition-transform">{icon}</div>
    <p className="text-[9px] font-black text-blue-300/40 uppercase tracking-[0.2em] mb-1.5">{label}</p>
    <p className="text-[10px] md:text-xs font-black text-white uppercase tracking-tighter leading-tight">{value}</p>
  </div>
);

export default Withdrawal;
