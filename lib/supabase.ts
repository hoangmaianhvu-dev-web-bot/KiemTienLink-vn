
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.43.0';

const SUPABASE_URL = 'https://qwotnbfrtyrgknysrbfs.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF3b3RuYmZydHlyZ2tueXNyYmZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg0NjE3NTcsImV4cCI6MjA4NDAzNzc1N30.na9nbFnN5BGrH7kWgjENl9cL8KyfOa2KwpPCYFmaUl8';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

/**
 * Ghi nhật ký hoạt động
 */
export async function sendLog(message: string, adminId: string = '0337117930') {
    try {
        await supabase.from('logs').insert([{ content: message, admin_id: adminId }]);
    } catch (err) {
        console.warn('Supabase Log Warning:', err);
    }
}

/**
 * Lấy danh sách nhiệm vụ
 */
export async function fetchTasks() {
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) {
        if (error.code === '42P01' || error.code === '42703') {
            console.warn(`Lưu ý: Truy vấn bảng 'tasks' thất bại. Trả về mảng rỗng.`);
            return [];
        }
        throw error;
    }
    return data || [];
}

/**
 * Cập nhật số dư người dùng
 */
export async function updateUserBalance(userId: string, newBalance: number, totalEarnings?: number, tasksCompleted?: number) {
    const updateData: any = { balance: newBalance };
    if (totalEarnings !== undefined) updateData.total_earnings = totalEarnings;
    if (tasksCompleted !== undefined) updateData.tasks_completed = tasksCompleted;

    const { error } = await supabase.from('users').update(updateData).eq('id', userId);
    if (error) throw error;
}

/**
 * Gửi yêu cầu rút tiền
 */
export async function createPayoutRequest(payout: any) {
    // Đảm bảo status là 'pending' viết thường theo yêu cầu bảo mật/db
    const payload = { 
        ...payout, 
        status: (payout.status || 'pending').toLowerCase() 
    };
    const { error } = await supabase.from('payouts').insert([payload]);
    if (error) {
        console.error("Lỗi createPayoutRequest:", error);
        throw error;
    }
}

/**
 * Lấy lịch sử rút tiền
 */
export async function fetchPayouts(userId?: string) {
    let query = supabase.from('payouts').select('*').order('created_at', { ascending: false });
    if (userId) query = query.eq('user_id', userId);
    const { data, error } = await query;
    if (error) {
        if (error.code === '42P01' || error.code === '42703') return [];
        throw error;
    }
    return data || [];
}

/**
 * Lấy thông số tổng quan cho Admin
 */
export async function fetchAdminStats() {
    try {
        const { data: users } = await supabase.from('users').select('balance, total_earnings');
        const { count: pendingCount } = await supabase.from('payouts').select('*', { count: 'exact', head: true }).ilike('status', 'pending');
        const { count: totalTasks } = await supabase.from('tasks').select('*', { count: 'exact', head: true });

        const totalUsers = users?.length || 0;
        const totalEarnings = users?.reduce((sum, u) => sum + (u.total_earnings || 0), 0) || 0;
        const totalBalance = users?.reduce((sum, u) => sum + (u.balance || 0), 0) || 0;

        return {
            totalUsers,
            totalEarnings,
            totalBalance,
            pendingPayouts: pendingCount || 0,
            activeTasks: totalTasks || 0
        };
    } catch (err) {
        console.error("Lỗi fetchAdminStats:", err);
        return { totalUsers: 0, totalEarnings: 0, totalBalance: 0, pendingPayouts: 0, activeTasks: 0 };
    }
}
