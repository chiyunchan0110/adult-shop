'use client';

import { useState } from 'react';
import { useCart } from '../components/CartContext';
import { useAuth } from '../components/AuthContext';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { isLoggedIn } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'credit-card',
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#12101A] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-[#8B8B9E] mb-4">購物車是空的</p>
          <a href="/" className="text-[#E8B4B8] hover:underline">繼續購物</a>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    // Mock order submission
    alert('訂單提交成功！感謝您的購買。');
    clearCart();
    window.location.href = '/';
  };

  const shippingCost = totalPrice >= 299 ? 0 : 30;
  const finalTotal = totalPrice + shippingCost;

  return (
    <div className="min-h-screen bg-[#12101A] pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="mb-8 text-3xl font-bold text-white">結算中心</h1>

        {!isLoggedIn && (
          <div className="mb-6 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 p-4 text-center">
            <p className="text-[#D4AF37]">
              登錄後可享受會員優惠和快速結算
              <a href="/login/" className="ml-2 underline">立即登錄</a>
            </p>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left: Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Shipping */}
            <div className="rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] border border-[#E8B4B8]/10 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF2D6F] text-sm font-bold text-white">
                  1
                </div>
                <h2 className="text-lg font-semibold text-white">配送信息</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm text-[#8B8B9E]">收件人姓名</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl bg-[#12101A] border border-[#E8B4B8]/10 px-4 py-3 text-white placeholder-[#8B8B9E] focus:border-[#FF2D6F] focus:outline-none"
                    placeholder="輸入姓名"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-[#8B8B9E]">聯繫電話</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-xl bg-[#12101A] border border-[#E8B4B8]/10 px-4 py-3 text-white placeholder-[#8B8B9E] focus:border-[#FF2D6F] focus:outline-none"
                    placeholder="輸入電話"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-sm text-[#8B8B9E]">詳細地址</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded-xl bg-[#12101A] border border-[#E8B4B8]/10 px-4 py-3 text-white placeholder-[#8B8B9E] focus:border-[#FF2D6F] focus:outline-none"
                    placeholder="輸入詳細地址"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Payment */}
            <div className="rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] border border-[#E8B4B8]/10 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF2D6F] text-sm font-bold text-white">
                  2
                </div>
                <h2 className="text-lg font-semibold text-white">支付方式</h2>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'credit-card', label: '信用卡', icon: '💳' },
                  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                  { id: 'alipay', label: '支付寶', icon: '🔵' },
                  { id: 'wechat', label: '微信支付', icon: '🟢' },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
                      formData.paymentMethod === method.id
                        ? 'border-[#FF2D6F] bg-[#FF2D6F]/5'
                        : 'border-[#E8B4B8]/10 hover:border-[#E8B4B8]/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={formData.paymentMethod === method.id}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="h-4 w-4 accent-[#FF2D6F]"
                    />
                    <span className="text-xl">{method.icon}</span>
                    <span className="text-white">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] border border-[#E8B4B8]/10 p-6">
              <h2 className="mb-4 text-lg font-semibold text-white">訂單摘要</h2>

              <div className="mb-4 space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="text-sm text-white">{item.name}</p>
                      <p className="text-xs text-[#8B8B9E]">數量: {item.quantity}</p>
                    </div>
                    <p className="text-sm text-[#E8B4B8]">¥{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-[#E8B4B8]/10 pt-4">
                <div className="flex justify-between text-[#8B8B9E]">
                  <span>商品小計</span>
                  <span>¥{totalPrice}</span>
                </div>
                <div className="flex justify-between text-[#8B8B9E]">
                  <span>運費</span>
                  <span>{shippingCost === 0 ? '免運費' : `¥${shippingCost}`}</span>
                </div>
                {shippingCost === 0 && (
                  <div className="text-xs text-[#D4AF37]">
                    🎉 滿 ¥299 免運費
                  </div>
                )}
                <div className="flex justify-between border-t border-[#E8B4B8]/10 pt-2">
                  <span className="text-lg font-semibold text-white">合計</span>
                  <span className="text-2xl font-bold text-[#E8B4B8]">¥{finalTotal}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="pulse-glow w-full rounded-xl bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] py-4 font-semibold text-white shadow-lg transition-all hover:shadow-[#FF2D6F]/50"
            >
              確認下單 🔒
            </button>

            <div className="text-center">
              <p className="text-xs text-[#8B8B9E]">
                🔒 私密包裝 · 匿名配送 · 安全支付
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
