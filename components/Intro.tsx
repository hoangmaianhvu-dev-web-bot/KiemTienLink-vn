
import React from 'react';
// Added missing ArrowRight import from lucide-react
import { Newspaper, BookOpen, ShieldCheck, Mail, Users, Gift, Share2, ArrowRight } from 'lucide-react';

const Intro: React.FC = () => {
  const blogs = [
    {
      title: "Mẹo kiếm 500k/ngày từ link rút gọn 2026",
      desc: "Khám phá chiến lược chia sẻ link hiệu quả trên các nền tảng mạng xã hội mới nhất.",
      img: "https://picsum.photos/400/250?random=10"
    },
    {
      title: "Chính sách bảo mật & Chống gian lận",
      desc: "Chúng tôi luôn ưu tiên sự công bằng và minh bạch cho tất cả người dùng thật.",
      img: "https://picsum.photos/400/250?random=11"
    },
    {
      title: "Bằng chứng thanh toán tháng 05/2024",
      desc: "Hơn 2 tỷ đồng đã được chi trả cho cộng đồng kiếm tiền link Việt Nam.",
      img: "https://picsum.photos/400/250?random=12"
    }
  ];

  return (
    <div className="space-y-12 max-w-4xl mx-auto py-4 animate-fadeInUp">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-royal-blue leading-tight">Về KiemTienLink.vn</h1>
        <p className="text-gray-500 text-lg">Hệ thống MMO uy tín số 1 Việt Nam với hơn 500.000 thành viên.</p>
      </div>

      {/* Referral Section - NEW */}
      <div className="bg-gradient-to-br from-[#002366] to-[#004e92] p-8 rounded-[32px] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 animate-float">
          <Users size={160} />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-white/20">
            <Gift size={14} className="mr-2 text-gold" /> Chương trình giới thiệu
          </div>
          <h2 className="text-3xl font-black mb-4">Nhận 5% Hoa Hồng <span className="text-gold">Trọn Đời</span></h2>
          <p className="text-blue-100 mb-8 max-w-lg leading-relaxed">
            Giới thiệu bạn bè tham gia KiemTienLink.vn và bạn sẽ nhận ngay 5% giá trị mỗi nhiệm vụ mà họ hoàn thành. Tiền được cộng trực tiếp vào số dư của bạn ngay lập tức.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-white/10 border border-white/20 px-6 py-4 rounded-2xl flex-grow font-mono text-sm flex items-center justify-between">
              <span>kiemtienlink.vn/ref/admin888</span>
              <button className="text-gold font-bold text-xs hover:underline">SAO CHÉP</button>
            </div>
            <button className="bg-gold text-white px-8 py-4 rounded-2xl font-black shadow-lg flex items-center justify-center hover:scale-105 transition-all">
              <Share2 size={20} className="mr-2" /> CHIA SẺ NGAY
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-8">
        <div className="p-6">
          <div className="w-16 h-16 bg-blue-50 text-royal-blue rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={32} />
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Uy tín & Bảo mật</h3>
          <p className="text-sm text-gray-500">Thanh toán đúng hẹn, minh bạch số liệu 100%.</p>
        </div>
        <div className="p-6">
          <div className="w-16 h-16 bg-yellow-50 text-gold rounded-2xl flex items-center justify-center mx-auto mb-4">
            <BookOpen size={32} />
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Dễ dàng bắt đầu</h3>
          <p className="text-sm text-gray-500">Không cần vốn, chỉ cần điện thoại hoặc máy tính.</p>
        </div>
        <div className="p-6">
          <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Mail size={32} />
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Hỗ trợ 24/7</h3>
          <p className="text-sm text-gray-500">Đội ngũ kỹ thuật luôn sẵn sàng giải đáp thắc mắc.</p>
        </div>
      </div>

      <div className="space-y-6 pt-12">
        <h2 className="text-2xl font-black text-gray-800 flex items-center">
          <Newspaper size={24} className="mr-2 text-royal-blue" />
          Kiến thức MMO mới nhất
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((b, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer">
              <div className="h-40 overflow-hidden">
                <img src={b.img} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h4 className="font-bold text-gray-800 mb-2 line-clamp-2">{b.title}</h4>
                <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">{b.desc}</p>
                <div className="mt-4 pt-4 border-t border-gray-50 text-xs font-bold text-royal-blue uppercase tracking-tight flex items-center">
                  Đọc tiếp <ArrowRight size={12} className="ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Intro;
