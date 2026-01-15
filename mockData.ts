
import { User, Task, PayoutRequest, SecurityLog, AppNotification } from './types';

export const currentUser: User = {
  id: 'ADMIN_NTHD', 
  name: 'Nguyễn Thành Hưng Đạo',
  email: 'nthd@gmail.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
  balance: 2450000,
  totalEarnings: 15780000,
  tasksCompleted: 452,
  isVIP: true,
  isBanned: false,
  joinDate: '2024-01-01',
  bankName: 'Vietcombank',
  bankHolder: 'NGUYEN THANH HUNG DAO',
  bankNumber: '190420098888',
  momoNumber: '0337117930',
  garenaEmail: 'nthd@gmail.com'
};

// Đã xóa toàn bộ nhiệm vụ ảo
export const mockTasks: Task[] = [];

export const mockPayouts: PayoutRequest[] = [];

export const mockSecurityLogs: SecurityLog[] = [];

export const mockNotifications: AppNotification[] = [
  { id: 'N1', title: 'Sự kiện X2 CPM', message: 'Tăng gấp đôi giá trị link rút gọn từ 12h-14h hằng ngày.', timestamp: '2 giờ trước', read: false },
  { id: 'N2', title: 'Cập nhật hệ thống', message: 'Hệ thống đã nâng cấp bảo mật IP mới.', timestamp: '1 ngày trước', read: true },
];

export const chartData = [
  { name: 'T2', income: 45000 },
  { name: 'T3', income: 52000 },
  { name: 'T4', income: 38000 },
  { name: 'T5', income: 65000 },
  { name: 'T6', income: 48000 },
  { name: 'T7', income: 72000 },
  { name: 'CN', income: 55000 },
];
