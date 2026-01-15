
import React, { useState, useRef, useEffect } from 'react';
import { AppView, User, AppNotification } from '../types';
// Added ShieldCheck to the imports below
import { Bell, User as UserIcon, Menu, X, LogOut, ChevronDown, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  user: User;
  notifications: AppNotification[];
  isLoggedIn: boolean;
  onLogin: () => void;
  onRegister: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentView, onViewChange, user, notifications, isLoggedIn, onLogin, onRegister, onLogout 
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter(n => !n.read).length;

  const menuItems = [
    { label: 'Trang chủ', view: AppView.DASHBOARD },
    { label: 'Nhiệm vụ', view: AppView.TASKS },
    { label: 'Rút tiền', view: AppView.WITHDRAW },
    { label: 'Giới thiệu', view: AppView.INTRO },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => onViewChange(AppView.DASHBOARD)}>
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-105 transition-transform shadow-md">
              <span className="text-white font-black text-xl italic">K</span>
            </div>
            <span className="text-2xl font-black italic tracking-tight text-blue-600 hidden sm:block">
              KiemTienLink.vn
            </span>
          </div>

          {/* Navigation */}
          {isLoggedIn && (
            <nav className="hidden md:flex space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => { onViewChange(item.view); }}
                  className={`text-sm font-semibold transition-all duration-200 uppercase tracking-wider
                    ${currentView === item.view ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-400 hover:text-blue-600'}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <div className="relative">
                  <button onClick={() => setShowNotifs(!showNotifs)} className="p-2 text-gray-500 hover:text-blue-600 relative transition-colors">
                    <Bell size={22} />
                    {unreadCount > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>}
                  </button>
                  {showNotifs && (
                    <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 shadow-2xl rounded-xl z-50 overflow-hidden animate-fadeInUp">
                      <div className="p-4 border-b border-gray-50 bg-gray-50 flex justify-between items-center">
                        <h3 className="font-bold text-xs text-gray-700 uppercase">Thông báo mới</h3>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {notifications.map(n => (
                          <div key={n.id} className="p-4 border-b border-gray-50 hover:bg-blue-50 transition-colors cursor-pointer">
                            <p className="text-sm font-bold text-gray-800">{n.title}</p>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">{n.message}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative" ref={userMenuRef}>
                  <div 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-3 border-l pl-4 border-gray-100 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-black text-gray-400 uppercase leading-none mb-1">Số dư: <span className="text-green-600">{user.balance.toLocaleString()}đ</span></p>
                      <p className="text-sm font-bold text-gray-900 leading-none flex items-center">{user.name} <ChevronDown size={14} className="ml-1 text-gray-400" /></p>
                    </div>
                    <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-blue-600 p-0.5 shadow-sm" alt="Avatar" />
                  </div>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 shadow-2xl rounded-2xl z-50 py-2 animate-fadeInUp">
                      <div className="px-4 py-2 border-b border-gray-50 mb-1">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tài khoản</p>
                        <p className="text-sm font-bold text-gray-800 truncate">{user.email}</p>
                      </div>
                      <button 
                        onClick={() => { onViewChange(AppView.PROFILE); setShowUserMenu(false); }}
                        className="w-full text-left px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 flex items-center transition-colors"
                      >
                        <UserIcon size={18} className="mr-3 text-gray-400" /> Hồ sơ cá nhân
                      </button>
                      <button 
                        onClick={() => { onViewChange(AppView.SECURITY); setShowUserMenu(false); }}
                        className="w-full text-left px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 flex items-center transition-colors"
                      >
                        <ShieldCheck size={18} className="mr-3 text-gray-400" /> Đổi mật khẩu
                      </button>
                      <div className="h-px bg-gray-50 my-1"></div>
                      <button 
                        onClick={() => { onLogout(); setShowUserMenu(false); }}
                        className="w-full text-left px-4 py-3 text-sm font-black text-red-500 hover:bg-red-50 hover:text-red-600 flex items-center transition-colors uppercase tracking-tight"
                      >
                        <LogOut size={18} className="mr-3" /> Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex space-x-3">
                <button 
                  onClick={onLogin} 
                  className="px-6 py-2.5 bg-blue-600 text-white text-sm font-black rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all uppercase tracking-wider"
                >
                  ĐĂNG NHẬP
                </button>
                <button 
                  onClick={onRegister} 
                  className="px-6 py-2.5 bg-white border-2 border-blue-600 text-blue-600 text-sm font-black rounded-lg hover:bg-blue-50 transition-all uppercase tracking-wider"
                >
                  ĐĂNG KÝ
                </button>
              </div>
            )}
            
            <button className="md:hidden p-2 text-gray-500" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-6 px-4 space-y-4 animate-fadeInUp">
          {isLoggedIn ? (
            <>
              {menuItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => { onViewChange(item.view); setIsMobileMenuOpen(false); }}
                  className={`block w-full text-left px-4 py-3 text-sm font-bold rounded-xl transition-all
                    ${currentView === item.view ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="h-px bg-gray-100 my-4"></div>
              <button 
                onClick={() => { onViewChange(AppView.PROFILE); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 text-sm font-bold text-gray-500 flex items-center"
              >
                <UserIcon size={18} className="mr-3" /> Hồ sơ cá nhân
              </button>
              <button 
                onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 text-sm font-bold text-red-500 flex items-center"
              >
                <LogOut size={18} className="mr-3" /> Đăng xuất
              </button>
            </>
          ) : (
            <div className="flex flex-col space-y-3 p-2">
               <button onClick={onLogin} className="w-full py-4 bg-blue-600 text-white font-black rounded-xl uppercase tracking-widest">Đăng nhập</button>
               <button onClick={onRegister} className="w-full py-4 bg-white border-2 border-blue-600 text-blue-600 font-black rounded-xl uppercase tracking-widest">Đăng ký</button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
