
import React from 'react';

const Ticker: React.FC = () => {
  const transactions = [
    "Thành viên hieu_tran vừa rút thành công 50,000đ về Momo!",
    "Chuc mừng user88 nhận 100,000đ qua Agribank.",
    "Bạn minh_anh đã hoàn thành nhiệm vụ VIP: +5,000đ.",
    "Hệ thống vừa thanh toán 250,000đ cho ID: 99120.",
    "Sự kiện X2 CPM đang diễn ra - Đừng bỏ lỡ!",
    "Thanh toán 1,200,000đ thành công cho admin_test.",
  ];

  return (
    <div className="bg-royal-blue text-white py-2 text-xs font-medium overflow-hidden border-b border-[#001a4d]">
      <div className="ticker-container flex items-center">
        <div className="px-4 bg-royal-blue z-10 font-bold border-r border-[#003399]">NEWS:</div>
        <div className="ticker-scroll flex space-x-12">
          {transactions.concat(transactions).map((text, i) => (
            <span key={i} className="flex items-center">
              <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2"></span>
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ticker;
