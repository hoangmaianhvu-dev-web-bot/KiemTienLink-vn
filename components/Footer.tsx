
import React from 'react';
import { Facebook, Youtube, Twitter, Instagram, AlertTriangle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 shadow-lg">
                <span className="text-white font-black text-xl italic">K</span>
              </div>
              <span className="text-2xl font-black text-slate-900">KiemTienLink.vn</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm font-medium">
              Nền tảng kiếm tiền MMO uy tín số 1 Việt Nam 2026. Chúng tôi cung cấp giải pháp vượt link và thực hiện nhiệm vụ với CPM cạnh tranh nhất thị trường. Sứ mệnh của chúng tôi là tạo ra thu nhập thụ động cho cộng đồng MMO chuyên nghiệp.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Youtube, Twitter, Instagram].map((Icon, i) => (
                <div key={i} className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer border border-slate-100">
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>

          {/* Links 1 */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] mb-8">Liên kết hệ thống</h4>
            <ul className="space-y-4">
              {['Bảng giá CPM', 'Bằng chứng thanh toán', 'Quy định sử dụng', 'API cho đối tác', 'Tuyển dụng'].map(link => (
                <li key={link}><a href="#" className="text-sm text-slate-500 font-bold hover:text-blue-600 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] mb-8">Pháp lý</h4>
            <ul className="space-y-4">
              {['Điều khoản dịch vụ', 'Chính sách bảo mật', 'Giải quyết tranh chấp', 'Liên hệ quảng cáo', 'Trợ giúp 24/7'].map(link => (
                <li key={link}><a href="#" className="text-sm text-slate-500 font-bold hover:text-blue-600 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            BẢN QUYỀN © 2026 THUỘC VỀ <span className="text-slate-900">KIEMTIENLINK.VN</span>. PHÁT TRIỂN BỞI ĐỘI NGŨ MMO CHUYÊN NGHIỆP.
          </p>
          <div className="flex items-center px-4 py-2 bg-amber-50 rounded-full border border-amber-100">
            <AlertTriangle size={14} className="text-amber-500 mr-2" />
            <span className="text-[10px] font-black text-amber-700 uppercase tracking-tight">CẢNH BÁO: Mọi hành vi sao chép giao diện sẽ bị xử lý theo pháp luật.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
