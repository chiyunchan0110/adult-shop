'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '../components/AuthContext';

export default function ProfilePage() {
  const { user, logout, isLoggedIn } = useAuth();
  const router = useRouter();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#12101A] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#8B8B9E] mb-4">請先登錄</p>
          <a href="/login/" className="text-[#E8B4B8] hover:underline">前往登錄</a>
        </div>
      </div>
    );
  }

  const menuItems = [
    { icon: '📦', label: '我的訂單', desc: '查看所有訂單記錄', action: () => alert('訂單功能開發中') },
    { icon: '❤️', label: '我的收藏', desc: '管理心願單商品', action: () => router.push('/wishlist/') },
    { icon: '📍', label: '收貨地址', desc: '管理配送地址', action: () => alert('地址管理開發中') },
    { icon: '🔔', label: '消息通知', desc: '優惠活動和訂單提醒', action: () => alert('通知功能開發中') },
    { icon: '⚙️', label: '賬號設置', desc: '修改密碼和個人信息', action: () => alert('設置功能開發中') },
    { icon: '🔒', label: '隱私設置', desc: '管理數據和隱私偏好', action: () => alert('隱私設置開發中') },
  ];

  return (
    <div className="min-h-screen bg-[#12101A] pt-20 pb-12">
      <div className="mx-auto max-w-4xl px-4">
        {/* Profile Header */}
        <div className="mb-8 rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] border border-[#E8B4B8]/10 p-8">
          <div className="flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] text-3xl">
              👤
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">{user?.name || '用戶'}</h1>
              <p className="text-[#8B8B9E]">{user?.email}</p>
              <div className="mt-2 flex gap-4">
                <span className="rounded-full bg-[#FF2D6F]/20 px-3 py-1 text-xs text-[#FF2D6F]">
                  VIP 會員
                </span>
                <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs text-[#D4AF37]">
                  積分: 1,250
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              className="rounded-xl border border-[#FF2D6F]/30 px-4 py-2 text-sm text-[#FF2D6F] transition-all hover:bg-[#FF2D6F]/10"
            >
              退出登錄
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mb-8 grid grid-cols-4 gap-4">
          {[
            { label: '待付款', value: '2' },
            { label: '待發貨', value: '1' },
            { label: '待收貨', value: '3' },
            { label: '已完成', value: '15' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-[#1E1B2E] p-4 text-center">
              <div className="text-2xl font-bold text-[#E8B4B8]">{stat.value}</div>
              <div className="text-xs text-[#8B8B9E]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="flex items-center gap-4 rounded-xl bg-gradient-to-b from-[#2A2640]/50 to-[#1E1B2E]/50 border border-[#E8B4B8]/5 p-6 transition-all hover:border-[#E8B4B8]/20 hover:bg-[#2A2640]"
            >
              <span className="text-2xl">{item.icon}</span>
              <div className="text-left">
                <div className="font-medium text-white">{item.label}</div>
                <div className="text-sm text-[#8B8B9E]">{item.desc}</div>
              </div>
              <span className="ml-auto text-[#8B8B9E]">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
