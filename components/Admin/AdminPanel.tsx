
import React, { useState } from 'react';
import { AdminView, PayoutRequest, SecurityLog, Task, AppNotification } from '../../types';
import { 
  X, LayoutDashboard, Users, CreditCard, Bell, Settings, 
  ShieldAlert, TrendingUp, Search, MoreVertical, Check, 
  X as XIcon, PlusCircle, Edit, AlertTriangle, 
  Eye, Send, Trash, Filter, Activity, Save, ArrowLeft, RefreshCw,
  Music, ToggleLeft, ToggleRight, Globe, Link as LinkIcon
} from 'lucide-react';

interface AdminPanelProps {
  onClose: () => void;
  stats: { totalUsers: number, totalEarnings: number, totalBalance: number, pendingPayouts: number, activeTasks: number };
  members: any[];
  payouts: PayoutRequest[];
  securityLogs: SecurityLog[];
  tasks: Task[];
  onApprovePayout: (id: string) => void;
  onRejectPayout: (id: string, reason: string) => void;
  onBroadcast: (title: string, msg: string) => void;
  onUpdateTask: (task: Task) => void;
  onAddTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onBanUser: (userId: string) => void;
  musicConfig?: { enabled: boolean, url: string };
  onUpdateMusicConfig?: (config: { enabled: boolean, url: string }) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  onClose, stats, members, payouts, securityLogs, tasks, 
  onApprovePayout, onRejectPayout, onBroadcast, 
  onUpdateTask, onAddTask, onDeleteTask, onBanUser,
  musicConfig, onUpdateMusicConfig
}) => {
  const [activeView, setActiveView] = useState<AdminView>(AdminView.OVERVIEW);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [rejectionId, setRejectionId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMsg, setNotifMsg] = useState('');

  const [tempMusicConfig, setTempMusicConfig] = useState(musicConfig || { enabled: true, url: '' });

  const renderContent = () => {
    switch (activeView) {
      case AdminView.OVERVIEW:
        return (
          <div className="space-y-6 animate-fadeIn">
             <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
               <SummaryCard label="TỔNG NGƯỜI DÙNG" value={stats.totalUsers.toLocaleString()} trend="Dữ liệu thực" color="blue" />
               <SummaryCard label="TIỀN ĐÃ PHÁT" value={`${(stats.totalEarnings / 1000000).toFixed(1)}Mđ`} trend={`${stats.totalEarnings.toLocaleString()} VNĐ`} color="emerald" />
               <SummaryCard label="LỆNH RÚT CHỜ" value={stats.pendingPayouts} trend="Cần xử lý gấp" color="orange" />
               <SummaryCard label="NHIỆM VỤ SỐNG" value={stats.activeTasks} trend="Sẵn sàng" color="red" />
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#1a1f2e] border border-white/5 rounded-[24px] p-6 relative">
                  <h4 className="font-black text-white uppercase tracking-tight mb-6">Biểu đồ tăng trưởng hệ thống</h4>
                  <div className="h-[260px] flex items-end justify-between px-2 pt-10 relative border-b border-white/5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-[12%] bg-blue-600/5 border-t border-blue-500/10 rounded-t-sm h-[1px]"></div>
                    ))}
                    <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
                       <Activity size={32} className="text-blue-500/20 animate-pulse" />
                       <p className="text-[10px] font-black text-blue-400/30 uppercase tracking-[0.4em]">Đang thu thập dữ liệu...</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-4 text-center uppercase font-bold tracking-widest italic">Hệ thống đang đồng bộ hóa với Database thời gian thực.</p>
                </div>

                <div className="bg-[#1a1f2e] border border-white/5 rounded-[24px] p-6">
                  <h4 className="font-black text-white uppercase tracking-tight mb-6 flex items-center">
                    <Activity size={16} className="mr-2 text-blue-400" /> Trạng thái quỹ
                  </h4>
                  <div className="space-y-8">
                    <div className="space-y-2">
                       <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest opacity-60">Tổng nợ thành viên (Balance)</p>
                       <p className="text-2xl font-black text-white">{stats.totalBalance.toLocaleString()}đ</p>
                    </div>
                    <div className="space-y-2">
                       <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest opacity-60">Trung bình thu nhập/User</p>
                       <p className="text-2xl font-black text-emerald-400">
                          {stats.totalUsers > 0 ? (stats.totalEarnings / stats.totalUsers).toFixed(0).toLocaleString() : 0}đ
                       </p>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        );

      case AdminView.TASKS_MANAGEMENT:
        return (
          <div className="space-y-6">
            {isTaskFormOpen || editingTask ? (
              <div className="bg-[#1a1f2e] border border-white/5 rounded-[32px] p-8 max-w-2xl mx-auto shadow-2xl animate-zoomIn">
                <button onClick={() => { setIsTaskFormOpen(false); setEditingTask(null); }} className="text-gray-500 hover:text-white mb-6 flex items-center text-[10px] font-black uppercase tracking-widest"><ArrowLeft size={14} className="mr-2" /> Quay lại</button>
                <form className="space-y-6" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const data = {
                    id: editingTask?.id || Date.now().toString(),
                    title: formData.get('title') as string,
                    price: parseInt(formData.get('price') as string),
                    maxDaily: parseInt(formData.get('maxDaily') as string),
                    remaining: editingTask ? editingTask.remaining : parseInt(formData.get('maxDaily') as string),
                    url: formData.get('url') as string,
                  };
                  editingTask ? onUpdateTask(data as Task) : onAddTask(data as Task);
                  setIsTaskFormOpen(false); setEditingTask(null);
                }}>
                  <div className="grid grid-cols-2 gap-4">
                    <input name="title" defaultValue={editingTask?.title} placeholder="Tên nhiệm vụ" className="bg-black/20 border border-white/10 rounded-xl p-4 text-white w-full" required />
                    <input name="price" type="number" defaultValue={editingTask?.price} placeholder="Giá (đ)" className="bg-black/20 border border-white/10 rounded-xl p-4 text-white w-full" required />
                  </div>
                  <input name="maxDaily" type="number" defaultValue={editingTask?.maxDaily} placeholder="Giới hạn lượt/ngày" className="bg-black/20 border border-white/10 rounded-xl p-4 text-white w-full" required />
                  <input name="url" defaultValue={editingTask?.url} placeholder="URL Nhiệm vụ" className="bg-black/20 border border-white/10 rounded-xl p-4 text-white w-full" required />
                  <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest">LƯU CẤU HÌNH</button>
                </form>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-black text-white uppercase tracking-widest">Quản lý Nhiệm vụ</h3>
                  <button onClick={() => setIsTaskFormOpen(true)} className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase flex items-center"><PlusCircle size={14} className="mr-2" /> Thêm nhiệm vụ</button>
                </div>
                <div className="bg-[#1a1f2e] border border-white/5 rounded-[24px] overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-black/20 text-gray-500 text-[10px] font-black uppercase tracking-widest">
                      <tr><th className="px-6 py-4">Tên</th><th className="px-6 py-4 text-center">Giá</th><th className="px-6 py-4 text-right">Thao tác</th></tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-[11px]">
                      {tasks.map(t => (
                        <tr key={t.id}>
                          <td className="px-6 py-4 font-bold text-gray-200">{t.title}</td>
                          <td className="px-6 py-4 text-center font-black text-blue-400">{t.price}đ</td>
                          <td className="px-6 py-4 text-right">
                            <button onClick={() => setEditingTask(t)} className="p-2 text-blue-400 hover:scale-125 transition-transform"><Edit size={14}/></button>
                            <button onClick={() => onDeleteTask(t.id)} className="p-2 text-red-400 hover:scale-125 transition-transform"><Trash size={14}/></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        );

      case AdminView.PAYOUTS:
        return (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="font-black text-white uppercase tracking-widest">Duyệt lệnh thanh toán</h3>
            <div className="bg-[#1a1f2e] border border-white/5 rounded-[24px] overflow-x-auto custom-scrollbar">
              <table className="w-full text-left min-w-[800px]">
                <thead className="bg-black/20 text-gray-500 text-[10px] font-black uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-5">Thành viên</th>
                    <th className="px-6 py-5">Phương thức</th>
                    <th className="px-6 py-5">Chi tiết thanh toán</th>
                    <th className="px-6 py-5 text-center">Tiền</th>
                    <th className="px-6 py-5 text-right">Duyệt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[11px]">
                  {payouts.map(p => (
                    <tr key={p.id}>
                      <td className="px-6 py-5">
                        <p className="font-bold text-gray-200">{p.userName}</p>
                        <p className="text-[9px] text-gray-500 uppercase">{p.timestamp.split(' ')[0]}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-2 py-1 rounded text-[9px] font-black uppercase ${
                          p.method === 'Bank' ? 'bg-blue-900/30 text-blue-400' : 
                          p.method === 'Momo' ? 'bg-pink-900/30 text-pink-400' : 'bg-orange-900/30 text-orange-400'
                        }`}>{p.method}</span>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-gray-300 font-medium bg-black/20 p-2 rounded-lg border border-white/5 leading-tight">
                          {p.paymentDetails}
                        </p>
                      </td>
                      <td className="px-6 py-5 text-center font-black text-emerald-400 text-lg">{p.amount.toLocaleString()}đ</td>
                      <td className="px-6 py-5 text-right">
                        {p.status === 'Pending' ? (
                          <div className="flex justify-end space-x-2">
                             {rejectionId === p.id ? (
                               <div className="flex items-center space-x-2 animate-fadeInLeft">
                                 <input className="bg-black/20 border border-white/10 rounded-lg p-2 text-xs text-white w-32 focus:border-red-500 transition-colors" placeholder="Lý do..." value={rejectionReason} onChange={e => setRejectionReason(e.target.value)} autoFocus />
                                 <button onClick={() => { onRejectPayout(p.id, rejectionReason); setRejectionId(null); setRejectionReason(''); }} className="p-2 bg-red-600 rounded text-white shadow-lg active:scale-90 transition-transform"><Check size={12}/></button>
                                 <button onClick={() => { setRejectionId(null); setRejectionReason(''); }} className="p-2 bg-gray-700 rounded text-white"><XIcon size={12}/></button>
                               </div>
                             ) : (
                               <>
                                <button onClick={() => onApprovePayout(p.id)} className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg hover:bg-emerald-500 hover:text-white transition-all"><Check size={16}/></button>
                                <button onClick={() => setRejectionId(p.id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all"><XIcon size={16}/></button>
                               </>
                             )}
                          </div>
                        ) : (
                          <div className="text-right">
                            <span className={`text-[9px] uppercase font-black px-2 py-1 rounded ${
                              p.status === 'Success' ? 'text-emerald-500 bg-emerald-500/10' : 'text-red-500 bg-red-500/10'
                            }`}>{p.status}</span>
                            {p.reason && <p className="text-[8px] text-red-400 mt-1 italic truncate max-w-[100px] ml-auto">{p.reason}</p>}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case AdminView.SETTINGS:
        return (
          <div className="max-w-2xl mx-auto space-y-8 animate-fadeIn">
            <h3 className="text-xl font-black text-white uppercase text-center tracking-widest">Cấu hình hệ thống</h3>
            
            {/* Music Settings Card */}
            <div className="bg-[#1a1f2e] p-8 rounded-[36px] border border-white/5 space-y-8 shadow-2xl relative overflow-hidden group">
               <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                  <Music size={160} />
               </div>
               
               <div className="flex items-center justify-between border-b border-white/5 pb-6">
                 <div>
                   <h4 className="text-white font-black uppercase tracking-tight flex items-center text-lg">
                     <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center mr-4">
                        <Music size={20} className="text-blue-400" />
                     </div>
                     Âm nhạc hệ thống
                   </h4>
                   <p className="text-gray-500 text-[10px] mt-1 font-bold uppercase tracking-widest ml-14">Cấu hình trình phát nhạc lofi thư giãn</p>
                 </div>
                 <button 
                   onClick={() => setTempMusicConfig(prev => ({ ...prev, enabled: !prev.enabled }))}
                   className={`flex items-center px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                     tempMusicConfig.enabled ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' : 'bg-gray-800 text-gray-500 border border-white/5'
                   }`}
                 >
                   {tempMusicConfig.enabled ? <ToggleRight size={20} className="mr-2" /> : <ToggleLeft size={20} className="mr-2" />}
                   {tempMusicConfig.enabled ? 'Đang bật' : 'Đang tắt'}
                 </button>
               </div>

               <div className="space-y-4">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block ml-1">SoundCloud Track/Playlist URL</label>
                 <div className="relative group/input">
                   <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center transition-colors group-focus-within/input:bg-blue-600/20">
                     <LinkIcon className="text-gray-500 group-focus-within/input:text-blue-400 transition-colors" size={18} />
                   </div>
                   <input 
                     value={tempMusicConfig.url} 
                     onChange={e => setTempMusicConfig(prev => ({ ...prev, url: e.target.value }))}
                     className="w-full bg-black/20 border border-white/10 rounded-2xl pl-16 pr-6 py-6 text-white focus:border-blue-500 transition-all font-mono text-xs outline-none shadow-inner" 
                     placeholder="VD: https://api.soundcloud.com/tracks/..." 
                   />
                 </div>
                 <p className="text-[9px] text-gray-500 italic ml-1 leading-relaxed">
                   Ghi chú: Bạn có thể lấy link từ mã nhúng của SoundCloud để trình phát hoạt động ổn định nhất.
                 </p>
               </div>

               <button 
                 onClick={() => onUpdateMusicConfig?.(tempMusicConfig)}
                 className="w-full py-6 bg-blue-600 text-white rounded-[24px] font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/30 active:scale-95 group/save"
               >
                 <Save size={20} className="mr-3 group-hover:scale-110 transition-transform" /> CẬP NHẬT CẤU HÌNH
               </button>
            </div>

            {/* Other System Settings (Disabled Placeholder) */}
            <div className="bg-[#1a1f2e]/50 p-6 rounded-[32px] border border-white/5 flex items-center justify-between opacity-30 grayscale cursor-not-allowed">
               <div className="flex items-center">
                  <Globe size={20} className="mr-4 text-gray-400" />
                  <p className="text-[10px] font-black text-white uppercase tracking-widest">Cấu hình Mail Server & API Gateway</p>
               </div>
               <Settings size={18} className="text-gray-500" />
            </div>
          </div>
        );

      case AdminView.NOTIFICATIONS:
        return (
          <div className="max-w-xl mx-auto space-y-8 animate-fadeIn">
            <h3 className="text-xl font-black text-white uppercase text-center tracking-widest">Thông báo hệ thống</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              onBroadcast(notifTitle, notifMsg);
              setNotifTitle(''); setNotifMsg(''); alert('Thông báo đã được gửi!');
            }} className="bg-[#1a1f2e] p-8 rounded-[32px] border border-white/5 space-y-6">
              <input value={notifTitle} onChange={e => setNotifTitle(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 transition-colors" placeholder="Tiêu đề" required />
              <textarea value={notifMsg} onChange={e => setNotifMsg(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white min-h-[150px] focus:border-blue-500 transition-colors" placeholder="Nội dung" required></textarea>
              <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest flex items-center justify-center hover:bg-blue-700 transition-colors"><Send size={16} className="mr-2" /> GỬI NGAY</button>
            </form>
          </div>
        );

      case AdminView.SECURITY:
        return (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-xl font-black text-red-500 uppercase tracking-widest flex items-center"><ShieldAlert size={20} className="mr-3" /> Fraud Center</h3>
            {securityLogs.length > 0 ? securityLogs.map(log => (
              <div key={log.id} className="bg-[#1a1f2e] border border-white/5 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-3"><span className="text-[9px] font-black text-red-400 border border-red-500/20 px-2 py-0.5 rounded uppercase">{log.type}</span><p className="font-bold text-white">{log.userName}</p></div>
                  <p className="text-xs text-gray-400 mt-1">{log.details}</p>
                </div>
                <button onClick={() => onBanUser(log.userId)} className="px-4 py-2 bg-red-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:brightness-110 transition-all">Ban User</button>
              </div>
            )) : (
              <div className="py-20 text-center text-gray-500 font-bold uppercase tracking-widest text-xs border-2 border-dashed border-white/5 rounded-[32px]">Không có hoạt động nghi vấn.</div>
            )}
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-6xl h-full max-h-[800px] bg-[#0c0e16] rounded-[48px] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex flex-col md:flex-row animate-zoomIn overflow-hidden">
        <div className="w-full md:w-64 bg-[#111420] border-r border-white/5 flex flex-col shrink-0 p-8">
          <div className="flex items-center mb-10">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-blue-600/20">
              <Settings className="text-white" size={20}/>
            </div>
            <h2 className="text-[11px] font-black text-white uppercase tracking-[0.2em]">Admin Portal</h2>
          </div>
          <nav className="space-y-2 flex-grow">
            <SidebarLink active={activeView === AdminView.OVERVIEW} icon={LayoutDashboard} label="Tổng quát" onClick={() => setActiveView(AdminView.OVERVIEW)} />
            <SidebarLink active={activeView === AdminView.TASKS_MANAGEMENT} icon={RefreshCw} label="Nhiệm vụ" onClick={() => setActiveView(AdminView.TASKS_MANAGEMENT)} />
            <SidebarLink active={activeView === AdminView.PAYOUTS} icon={CreditCard} label="Duyệt Payout" onClick={() => setActiveView(AdminView.PAYOUTS)} />
            <SidebarLink active={activeView === AdminView.NOTIFICATIONS} icon={Bell} label="Thông báo" onClick={() => setActiveView(AdminView.NOTIFICATIONS)} />
            <SidebarLink active={activeView === AdminView.SETTINGS} icon={Settings} label="Cài đặt" onClick={() => setActiveView(AdminView.SETTINGS)} />
            <div className="pt-6 mt-6 border-t border-white/5">
                <SidebarLink active={activeView === AdminView.SECURITY} icon={ShieldAlert} label="Bảo mật" onClick={() => setActiveView(AdminView.SECURITY)} isDanger />
            </div>
          </nav>
          <button onClick={onClose} className="mt-4 p-4 text-gray-500 hover:text-white uppercase font-black text-[10px] tracking-widest flex items-center transition-colors"><X size={16} className="mr-2" /> Đóng Panel</button>
        </div>
        <div className="flex-grow flex flex-col min-w-0 bg-[#0e111a]">
          <div className="h-20 border-b border-white/5 flex items-center justify-between px-10 shrink-0">
             <h3 className="text-white font-black text-xl uppercase tracking-tight">{activeView}</h3>
             <button onClick={onClose} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-white bg-white/5 rounded-xl hover:bg-white/10 transition-all"><X size={20}/></button>
          </div>
          <div className="flex-grow overflow-y-auto p-10 custom-scrollbar">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
};

const SummaryCard = ({ label, value, trend, color }: any) => {
  const colors: any = { blue: 'text-blue-400 border-blue-500/20 bg-blue-500/5', emerald: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', orange: 'text-orange-400 border-orange-500/20 bg-orange-500/5', red: 'text-red-400 border-red-500/20 bg-red-500/5' };
  return (
    <div className={`border p-6 rounded-[32px] ${colors[color]} transition-all hover:scale-[1.02] hover:shadow-lg`}>
      <p className="text-[9px] font-black uppercase tracking-widest mb-2 opacity-60">{label}</p>
      <p className="text-2xl font-black text-white mb-1">{value}</p>
      <p className="text-[8px] font-black uppercase opacity-40 flex items-center">
         <Activity size={8} className="mr-1 text-inherit" /> {trend}
      </p>
    </div>
  );
};

const SidebarLink = ({ active, icon: Icon, label, onClick, isDanger }: any) => (
  <button onClick={onClick} className={`w-full flex items-center px-4 py-3.5 rounded-2xl transition-all duration-300 ${active ? 'bg-blue-600 text-white shadow-[0_10px_25px_rgba(37,99,235,0.3)] scale-[1.02]' : 'text-gray-500 hover:bg-white/5 hover:text-gray-200'} ${isDanger && !active ? 'hover:text-red-400 hover:bg-red-500/5' : ''}`}>
    <Icon size={18} className={`mr-3 transition-transform ${active ? 'scale-110' : ''}`} /><span className="text-[10px] font-black uppercase tracking-widest truncate">{label}</span>
  </button>
);

export default AdminPanel;
