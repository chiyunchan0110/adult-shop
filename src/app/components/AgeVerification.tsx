'use client';

import { useState, useEffect } from 'react';

export default function AgeVerification() {
  const [isVerified, setIsVerified] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const verified = document.cookie.includes('yusuo_age_verified=true');
    setIsVerified(verified);
  }, []);

  const handleVerify = () => {
    document.cookie = 'yusuo_age_verified=true; max-age=2592000; path=/';
    setIsExiting(true);
    setTimeout(() => setIsVerified(true), 500);
  };

  const handleExit = () => {
    window.location.href = 'https://www.google.com';
  };

  if (isVerified) return null;

  return (
    <div className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative mx-4 w-full max-w-md overflow-hidden rounded-2xl border border-[#E8B4B8]/20 bg-[#151520] p-8 shadow-2xl">
        {/* Decorative elements */}
        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[#FF2D6F]/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-[#E8B4B8]/10 blur-3xl" />
        
        <div className="relative">
          <div className="mb-6 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FF2D6F]/20 text-3xl">
              🔞
            </div>
            <h2 className="mb-2 text-2xl font-bold text-white">年齡驗證</h2>
            <p className="text-[#8B8B9E]">本網站包含成人內容</p>
          </div>

          <div className="mb-8 rounded-xl bg-[#1E1E2E] p-4 text-center">
            <p className="mb-2 text-lg text-[#E8B4B8]">僅限 18 歲或以上人士訪問</p>
            <p className="text-sm text-[#8B8B9E]">
              進入本網站即表示您同意我們的服務條款，並確認您已達法定成年年齡。
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleVerify}
              className="w-full rounded-xl bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-[#FF2D6F]/30 active:scale-[0.98]"
            >
              ✅ 我已年滿 18 歲，進入網站
            </button>
            <button
              onClick={handleExit}
              className="w-full rounded-xl border border-[#8B8B9E]/30 bg-transparent py-3 text-sm text-[#8B8B9E] transition-all hover:bg-[#8B8B9E]/10"
            >
              ❌ 我未滿 18 歲，離開網站
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-[#8B8B9E]/60">
            ⚠️ 未滿 18 歲訪問可能違反當地法律法規
          </p>
        </div>
      </div>
    </div>
  );
}
