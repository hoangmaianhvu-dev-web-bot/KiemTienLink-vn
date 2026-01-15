
import React, { useState, useCallback, useEffect } from 'react';
import { AppView, User, Task, PayoutRequest, SecurityLog, AppNotification } from './types';
import { currentUser as initialUser } from './mockData';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';
import Withdrawal from './components/Withdrawal';
import Intro from './components/Intro';
import Profile from './components/Profile';
import Security from './components/Security';
import AdminRobot from './components/Admin/AdminRobot';
import AdminPanel from './components/Admin/AdminPanel';
import LandingPage from './components/Landing/LandingPage';
import AuthModal from './components/Auth/AuthModal';
import FloatingAds from './components/FloatingAds';
import TaskDetailModal from './components/TaskDetailModal';
import MusicPlayer from './components/MusicPlayer';
import { supabase, fetchTasks, fetchPayouts, updateUserBalance, createPayoutRequest, sendLog, fetchAdminStats } from './lib/supabase';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [user, setUser] = useState<User | null>(null);
  const [isFlashActive, setIsFlashActive] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  // Cấu hình âm nhạc hệ thống - Mặc định theo mã nhúng SoundCloud mới
  const [musicConfig, setMusicConfig] = useState({
    enabled: true,
    url: 'https://api.soundcloud.com/tracks/1744116417'
  });

  const [tasks, setTasks] = useState<Task[]>([]);
  const [payouts, setPayouts] = useState<PayoutRequest[]>([]);
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [adminStats, setAdminStats] = useState({ totalUsers: 0, totalEarnings: 0, totalBalance: 0, pendingPayouts: 0, activeTasks: 0 });

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [completedToday, setCompletedToday] = useState(0);
  const [earnedToday, setEarnedToday] = useState(0);

  const ADMIN_EMAIL = 'nthd@gmail.com';

  const mapTask = (t: any): Task => ({
    id: t.id,
    title: t.title || t.name || 'Nhiệm vụ không tên',
    price: t.price ?? t.reward ?? t.amount ?? 0,
    remaining: t.remaining ?? 0,
    maxDaily: t.max_daily ?? t.maxDaily ?? 10,
    url: t.url || '#',
    source: t.source || 'Hệ thống',
    rules: t.rules || []
  });

  const mapPayout = (p: any): PayoutRequest => {
    let displayStatus: 'Pending' | 'Success' | 'Rejected' = 'Pending';
    const dbStatus = (p.status || '').toLowerCase();
    if (dbStatus === 'success') displayStatus = 'Success';
    else if (dbStatus === 'rejected') displayStatus = 'Rejected';
    else displayStatus = 'Pending';

    return {
      id: p.id,
      userId: p.user_id,
      userName: p.user_name,
      amount: p.amount,
      method: p.method,
      status: displayStatus,
      timestamp: p.created_at || p.timestamp,
      paymentDetails: p.payment_details || 'Không có thông tin',
      reason: p.reason
    };
  };

  const loadAppData = async () => {
    try {
      const [taskData, payoutData, stats] = await Promise.all([
        fetchTasks(),
        fetchPayouts(),
        fetchAdminStats()
      ]);
      
      const mappedTasks = (taskData || []).map(mapTask).sort((a, b) => b.price - a.price);
      setTasks(mappedTasks);
      setPayouts((payoutData || []).map(mapPayout));
      setAdminStats(stats);
      
      const { data: notifs, error: notifError } = await supabase.from('notifications').select('*').order('created_at', { ascending: false });
      if (!notifError) setNotifications(notifs || []);

      const { data: config } = await supabase.from('settings').select('*').eq('key', 'music_config').single();
      if (config) {
        setMusicConfig(config.value);
      }
    } catch (err: any) {
      console.error('Lỗi tải dữ liệu:', err?.message || err);
    }
  };

  useEffect(() => {
    loadAppData();
  }, [isLoggedIn, isAdminOpen]);

  const triggerFlash = useCallback(() => {
    setIsFlashActive(true);
    setTimeout(() => setIsFlashActive(false), 500);
  }, []);

  const changeView = (newView: AppView) => {
    if (newView === view) return;
    triggerFlash();
    setView(newView);
    window.scrollTo(0, 0);
  };

  const handleAuthSuccess = (supabaseUser: any) => {
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
    setUser({
      id: supabaseUser.id,
      email: supabaseUser.email,
      name: supabaseUser.name,
      balance: supabaseUser.balance,
      totalEarnings: supabaseUser.total_earnings,
      isVIP: supabaseUser.is_vip,
      isBanned: supabaseUser.is_banned,
      joinDate: supabaseUser.created_at,
      avatar: supabaseUser.avatar,
      bankName: supabaseUser.bank_name,
      bankNumber: supabaseUser.bank_number,
      bankHolder: supabaseUser.bank_holder,
      momoNumber: supabaseUser.momo_number,
      garenaEmail: supabaseUser.garena_email,
      tasksCompleted: supabaseUser.tasks_completed
    });
    triggerFlash();
  };

  const handleTaskStart = (task: Task) => {
    setSelectedTask(null);
    alert(`Chuyển hướng nhiệm vụ: ${task.title}`);
    setTimeout(() => validateTaskCompletion(task), 2000);
  };

  const validateTaskCompletion = async (task: Task) => {
    if (!user) return;
    try {
      const newBalance = user.balance + task.price;
      const newTotalEarnings = user.totalEarnings + task.price;
      const newTasksCompleted = (user.tasksCompleted || 0) + 1;

      await updateUserBalance(user.id, newBalance, newTotalEarnings, newTasksCompleted);
      
      setUser(prev => prev ? ({
        ...prev,
        balance: newBalance,
        totalEarnings: newTotalEarnings,
        tasksCompleted: newTasksCompleted
      }) : null);

      setCompletedToday(prev => prev + 1);
      setEarnedToday(prev => prev + task.price);
      
      triggerFlash();
      await sendLog(`User ${user.email} hoàn thành nhiệm vụ ${task.title}: +${task.price}đ`);
    } catch (err: any) {
      console.error('Lỗi cập nhật số dư:', err?.message || err);
    }
  };

  const renderView = () => {
    if (!isLoggedIn || !user) return <LandingPage onGetStarted={() => handleOpenAuth('register')} />;
    switch (view) {
      case AppView.DASHBOARD: return <Dashboard user={user} />;
      case AppView.TASKS: return <Tasks tasks={tasks} completedToday={completedToday} earnedToday={earnedToday} onViewChange={changeView} onComplete={(id) => setSelectedTask(tasks.find(t => t.id === id) || null)} />;
      case AppView.WITHDRAW: return <Withdrawal user={user} history={payouts.filter(p => p.userId === user.id)} onSubmit={async (amount, method) => {
        try {
          let paymentDetails = "";
          if (method === 'Bank') {
            paymentDetails = `${user.bankName} - ${user.bankNumber} (${user.bankHolder})`;
          } else if (method === 'Momo') {
            paymentDetails = `Momo: ${user.momoNumber}`;
          } else {
            paymentDetails = `Garena Email: ${user.garenaEmail}`;
          }

          const newReq = { 
            user_id: user.id, 
            user_name: user.name, 
            amount, 
            method, 
            status: 'pending',
            payment_details: paymentDetails
          };
          
          await createPayoutRequest(newReq);
          const newBalance = user.balance - amount;
          await updateUserBalance(user.id, newBalance);
          setUser(prev => prev ? ({ ...prev, balance: newBalance }) : null);
          const payoutData = await fetchPayouts();
          setPayouts((payoutData || []).map(mapPayout));
          alert('Gửi yêu cầu rút tiền thành công!');
        } catch (err: any) {
          alert('Lỗi rút tiền: ' + (err?.message || 'Vui lòng thử lại'));
        }
      }} />;
      case AppView.INTRO: return <Intro />;
      case AppView.PROFILE: return <Profile user={user} onUpdate={async (u) => {
        if (!user) return;
        try {
          const { error } = await supabase.from('users').update({
              name: u.name,
              bank_name: u.bankName,
              bank_number: u.bankNumber,
              bank_holder: u.bankHolder,
              momo_number: u.momoNumber,
              garena_email: u.garenaEmail
          }).eq('id', user.id);
          
          if (!error) {
              setUser({...u}); 
              alert('Cập nhật hồ sơ thành công!');
          } else {
              throw error;
          }
        } catch (err: any) {
          alert('Lỗi cập nhật hồ sơ: ' + (err.message || 'Vui lòng thử lại'));
        }
      }} />;
      case AppView.SECURITY: return <Security />;
      default: return <Dashboard user={user} />;
    }
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-white">
      <div className={`flash-effect ${isFlashActive ? 'animate-flash' : ''}`} />
      
      <Header 
        currentView={view} 
        onViewChange={changeView} 
        user={user || initialUser} 
        notifications={notifications}
        isLoggedIn={isLoggedIn}
        onLogin={() => handleOpenAuth('login')}
        onRegister={() => handleOpenAuth('register')}
        onLogout={() => { setIsLoggedIn(false); setUser(null); }}
      />

      <main className={`flex-grow ${isLoggedIn ? 'max-w-7xl mx-auto w-full px-4 sm:px-6 py-8' : ''}`}>
        <div className={isLoggedIn ? "bg-white rounded-[40px] shadow-sm border border-gray-100 min-h-[600px] p-6 md:p-10 animate-fadeInUp" : ""}>
          {renderView()}
        </div>
      </main>

      <Footer />

      {isLoggedIn && user?.email === ADMIN_EMAIL && <AdminRobot onClick={() => setIsAdminOpen(true)} />}

      {selectedTask && <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} onStart={() => handleTaskStart(selectedTask)} />}

      {isAdminOpen && (
        <AdminPanel 
          onClose={() => setIsAdminOpen(false)} 
          stats={adminStats}
          members={[]} 
          payouts={payouts}
          securityLogs={securityLogs}
          tasks={tasks}
          onApprovePayout={async (id) => {
             const { error } = await supabase.from('payouts').update({ status: 'success' }).eq('id', id);
             if (!error) {
                const payoutData = await fetchPayouts();
                setPayouts((payoutData || []).map(mapPayout));
             } else {
                alert('Lỗi duyệt: ' + error.message);
             }
          }}
          onRejectPayout={async (id, reason) => {
             const { error } = await supabase.from('payouts').update({ status: 'rejected', reason: reason }).eq('id', id);
             if (!error) {
                const payoutData = await fetchPayouts();
                setPayouts((payoutData || []).map(mapPayout));
                alert('Đã từ chối lệnh thanh toán!');
             } else {
                alert('Lỗi từ chối: ' + error.message);
             }
          }}
          onBroadcast={async (title, message) => {
             await supabase.from('notifications').insert([{ title, message }]);
             const { data } = await supabase.from('notifications').select('*').order('created_at', { ascending: false });
             setNotifications(data || []);
          }}
          onUpdateTask={async (t) => {
             await supabase.from('tasks').update({
               title: t.title,
               price: t.price,
               max_daily: t.maxDaily,
               remaining: t.remaining,
               url: t.url,
               source: t.source,
               rules: t.rules
             }).eq('id', t.id);
             const taskData = await fetchTasks();
             setTasks((taskData || []).map(mapTask).sort((a, b) => b.price - a.price));
          }}
          onAddTask={async (t) => {
             await supabase.from('tasks').insert([{
               title: t.title,
               price: t.price,
               max_daily: t.maxDaily,
               remaining: t.remaining,
               url: t.url,
               source: t.source,
               rules: t.rules
             }]);
             const taskData = await fetchTasks();
             setTasks((taskData || []).map(mapTask).sort((a, b) => b.price - a.price));
          }}
          onDeleteTask={async (id) => {
             await supabase.from('tasks').delete().eq('id', id);
             const taskData = await fetchTasks();
             setTasks((taskData || []).map(mapTask).sort((a, b) => b.price - a.price));
          }}
          onBanUser={(userId) => alert(`Khóa tài khoản: ${userId}`)}
          musicConfig={musicConfig}
          onUpdateMusicConfig={async (config) => {
             setMusicConfig(config);
             await supabase.from('settings').upsert({ key: 'music_config', value: config }, { onConflict: 'key' });
             alert('Đã cập nhật cấu hình âm nhạc hệ thống!');
          }}
        />
      )}

      {isAuthModalOpen && (
        <AuthModal 
          mode={authMode} 
          onClose={() => setIsAuthModalOpen(false)} 
          onSuccess={handleAuthSuccess}
          onSwitchMode={(m) => setAuthMode(m)}
        />
      )}
      
      {isLoggedIn && <FloatingAds />}

      <MusicPlayer embedUrl={musicConfig.url} isEnabled={musicConfig.enabled} />
    </div>
  );
};

export default App;
