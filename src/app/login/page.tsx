'use client';

import { useState } from 'react';
import { useAuth } from '../components/AuthContext';

export default function LoginPage() {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('兩次密碼輸入不一致');
          setLoading(false);
          return;
        }
        await register(formData.name, formData.email, formData.password);
      }
      window.location.href = '/';
    } catch {
      setError('操作失敗，請重試');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] border border-[#E8B4B8]/10 p-8">
          {/* Logo */}
          <div className="mb-8 text-center">
            <div className="text-3xl font-bold text-gradient mb-2">慾所</div>
            <p className="text-[#8B8B9E]">{isLogin ? '歡迎回來' : '創建新賬號'}</p>
          </div>

          {/* Toggle */}
          <div className="mb-6 flex rounded-xl bg-[#12101A] p-1">
            <button
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
                isLogin ? 'bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] text-white' : 'text-[#8B8B9E]'
              }`}
            >
              登錄
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
                !isLogin ? 'bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] text-white' : 'text-[#8B8B9E]'
              }`}
            >
              註冊
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="mb-1 block text-sm text-[#8B8B9E]">暱稱</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl bg-[#12101A] border border-[#E8B4B8]/10 px-4 py-3 text-white placeholder-[#8B8B9E] focus:border-[#FF2D6F] focus:outline-none transition-colors"
                  placeholder="輸入暱稱"
                  required
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-sm text-[#8B8B9E]">郵箱</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-xl bg-[#12101A] border border-[#E8B4B8]/10 px-4 py-3 text-white placeholder-[#8B8B9E] focus:border-[#FF2D6F] focus:outline-none transition-colors"
                placeholder="輸入郵箱地址"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm text-[#8B8B9E]">密碼</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full rounded-xl bg-[#12101A] border border-[#E8B4B8]/10 px-4 py-3 text-white placeholder-[#8B8B9E] focus:border-[#FF2D6F] focus:outline-none transition-colors"
                placeholder="輸入密碼"
                required
              />
            </div>

            {!isLogin && (
              <div>
                <label className="mb-1 block text-sm text-[#8B8B9E]">確認密碼</label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full rounded-xl bg-[#12101A] border border-[#E8B4B8]/10 px-4 py-3 text-white placeholder-[#8B8B9E] focus:border-[#FF2D6F] focus:outline-none transition-colors"
                  placeholder="再次輸入密碼"
                  required
                />
              </div>
            )}

            {error && (
              <div className="rounded-lg bg-[#FF2D6F]/10 px-4 py-2 text-sm text-[#FF2D6F]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] py-3 font-semibold text-white transition-all hover:shadow-lg hover:shadow-[#FF2D6F]/30 disabled:opacity-50"
            >
              {loading ? '處理中...' : isLogin ? '登錄' : '註冊'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-[#8B8B9E]">
              🔒 我們承諾保護您的隱私，絕不泄露任何個人信息
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
