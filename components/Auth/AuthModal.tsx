
import React, { useState } from 'react';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase, sendLog } from '../../lib/supabase';

interface AuthModalProps {
  mode: 'login' | 'register';
  onClose: () => void;
  onSuccess: (user: any) => void;
  onSwitchMode: (mode: 'login' | 'register') => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose, onSuccess, onSwitchMode }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    
    try {
      if (mode === 'register') {
        // 1. Kiểm tra email tồn tại
        const { data: existingUser } = await supabase.from('users').select('id').eq('email', email).single();
        if (existingUser) {
          throw new Error('Email này đã được đăng ký!');
        }

        // 2. Đăng ký mới
        const newUser = {
          email,
          name,
          password, // Trong thực tế nên hash mật khẩu, đây là bản demo logic
          balance: 0,
          total_earnings: 0,
          tasks_completed: 0,
          is_vip: false,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
        };

        const { data, error: regError } = await supabase.from('users').insert([newUser]).select();
        if (regError) throw regError;

        await sendLog(`Thành viên mới đăng ký: ${email}`);
        setSuccessMsg('Đăng ký thành công! Hãy đăng nhập.');
        setTimeout(() => onSwitchMode('login'), 1500);

      } else {
        // Logic Đăng nhập
        const { data: user, error: loginError } = await supabase
          .from('users')
          .select('*')
          .eq('email', email)
          .eq('password', password)
          .single();

        if (loginError || !user) {
          throw new Error('Email hoặc mật khẩu không chính xác!');
        }

        await sendLog(`Người dùng đăng nhập: ${email}`);
        onSuccess(user);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-[#000814]/60 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-md rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden animate-fadeInUp">
        <button onClick={onClose} className="absolute top-8 right-8 p-2 text-slate-300 hover:text-slate-900 transition-colors z-10">
          <X size={24} />
        </button>
        <div className="p-10 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
              {mode === 'login' ? 'ĐĂNG NHẬP' : 'ĐĂNG KÝ'}
            </h2>
            <p className="text-sm text-slate-400 mt-2 font-bold tracking-tight">Hệ thống lưu trữ bảo mật trên Cloud</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-600 text-xs font-black uppercase">
              <AlertCircle size={18} className="mr-3" /> {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center text-emerald-600 text-xs font-black uppercase">
              <CheckCircle2 size={18} className="mr-3" /> {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'register' && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Họ tên</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nguyễn Văn A" required className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all font-bold" />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@gmail.com" required className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all font-bold" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mật khẩu</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all font-bold" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-xl uppercase tracking-widest">
              {loading ? 'Đang kết nối Cloud...' : (mode === 'login' ? 'VÀO HỆ THỐNG' : 'TẠO TÀI KHOẢN')}
            </button>
            <button type="button" onClick={() => onSwitchMode(mode === 'login' ? 'register' : 'login')} className="w-full py-4 text-slate-400 font-black text-[10px] uppercase tracking-widest">
              {mode === 'login' ? 'Chưa có tài khoản? Đăng ký' : 'Đã có tài khoản? Đăng nhập'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
