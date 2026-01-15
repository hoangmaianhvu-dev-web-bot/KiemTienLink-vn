
export enum AppView {
  DASHBOARD = 'dashboard',
  TASKS = 'tasks',
  WITHDRAW = 'withdraw',
  INTRO = 'intro',
  PROFILE = 'profile',
  SECURITY = 'security'
}

export enum AdminView {
  OVERVIEW = 'overview',
  MEMBERS = 'members',
  PAYOUTS = 'payouts',
  NOTIFICATIONS = 'notifications',
  TASKS_MANAGEMENT = 'tasks_management',
  SETTINGS = 'settings',
  SECURITY = 'security'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  balance: number;
  totalEarnings: number;
  tasksCompleted: number;
  isVIP: boolean;
  isBanned: boolean;
  joinDate: string;
  fraudRisk?: 'Low' | 'Medium' | 'High';
  lastIP?: string;
  // Bank details
  bankName?: string;
  bankHolder?: string;
  bankNumber?: string;
  momoNumber?: string;
  garenaEmail?: string;
}

export interface Task {
  id: string;
  title: string;
  price: number;
  remaining: number;
  maxDaily: number;
  url: string;
  source?: string;
  rules?: string[];
}

export interface PayoutRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: 'Bank' | 'Momo' | 'Garena';
  status: 'Pending' | 'Success' | 'Rejected';
  timestamp: string;
  paymentDetails: string; // Cột thông tin thanh toán chi tiết
  reason?: string;
}

export interface SecurityLog {
  id: string;
  userId: string;
  userName: string;
  type: 'VPN' | 'Bug' | 'Hack' | 'Multiple IPs' | 'Fast Completion';
  details: string;
  timestamp: string;
  status: 'Unverified' | 'Banned' | 'Ignored';
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}
