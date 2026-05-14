'use client';

import { useCart } from './CartContext';

export default function CartSidebar() {
  const { items, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Sidebar */}
      <div className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md transform bg-[#151520] shadow-2xl transition-transform duration-300 ease-out">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#E8B4B8]/10 px-6 py-4">
            <h2 className="text-xl font-bold text-white">購物車 ({items.length})</h2>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="rounded-full p-2 text-[#8B8B9E] transition-colors hover:bg-[#1E1E2E] hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-[#8B8B9E]">
                <svg className="mb-4 h-16 w-16 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p>購物車是空的</p>
                <p className="mt-2 text-sm opacity-60">快去探索私密好物吧</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 rounded-xl bg-[#1E1E2E] p-4">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-[#0A0A0F]">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-white">{item.name}</h3>
                        <p className="text-xs text-[#8B8B9E]">{item.category}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="rounded-full bg-[#0A0A0F] px-2 py-1 text-xs text-white"
                          >
                            -
                          </button>
                          <span className="text-sm text-white">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="rounded-full bg-[#0A0A0F] px-2 py-1 text-xs text-white"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-semibold text-[#E8B4B8]">¥{item.price * item.quantity}</span>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-xs text-[#8B8B9E] hover:text-[#FF2D6F]"
                          >
                            刪除
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-[#E8B4B8]/10 px-6 py-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[#8B8B9E]">合計</span>
                <span className="text-2xl font-bold text-[#E8B4B8]">¥{totalPrice}</span>
              </div>
              <a
                href="/checkout/"
                onClick={() => setIsCartOpen(false)}
                className="block w-full rounded-xl bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] py-4 text-center font-semibold text-white transition-all hover:shadow-lg hover:shadow-[#FF2D6F]/30"
              >
                前往結算 🛒
              </a>
              <p className="mt-2 text-center text-xs text-[#8B8B9E]">
                🔒 私密包裝 · 匿名配送
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
