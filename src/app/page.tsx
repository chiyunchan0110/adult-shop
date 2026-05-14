'use client';

import { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import { products, categories } from './data/products';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category.includes(activeCategory === 'male' ? '男用' : activeCategory === 'female' ? '女用' : activeCategory === 'couples' ? '情侶' : '周邊'));

  const hotProducts = products.filter(p => p.isHot).slice(0, 4);
  const newProducts = products.filter(p => p.isNew);

  return (
    <div className="min-h-screen bg-[#12101A]">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-hero">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0">
          {/* Large ambient glow - top center */}
          <div className="absolute top-0 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#FF2D6F]/8 blur-[120px]" />
          
          {/* Side glows */}
          <div className="absolute top-1/3 -left-20 h-[500px] w-[500px] rounded-full bg-[#E8B4B8]/5 blur-[100px]" />
          <div className="absolute bottom-1/4 -right-20 h-[500px] w-[500px] rounded-full bg-[#8B1A4F]/10 blur-[100px]" />
          
          {/* Bottom ambient */}
          <div className="absolute bottom-0 left-1/4 h-[400px] w-[600px] rounded-full bg-[#2D132C]/20 blur-[100px]" />
        </div>
        
        {/* Animated floating orbs */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${20 + Math.random() * 60}px`,
                height: `${20 + Math.random() * 60}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `radial-gradient(circle, ${
                  i % 3 === 0 ? 'rgba(255,45,111,0.08)' : 
                  i % 3 === 1 ? 'rgba(232,180,184,0.06)' : 
                  'rgba(139,69,19,0.05)'
                } 0%, transparent 70%)`,
                animation: `float ${8 + Math.random() * 12}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 8}s`,
                filter: 'blur(2px)',
              }}
            />
          ))}
        </div>

        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(232,180,184,0.3) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(232,180,184,0.3) 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
          }}
        />

        <div className={`relative z-10 mx-auto max-w-4xl px-4 text-center transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="mb-6 inline-block rounded-full border border-[#E8B4B8]/20 bg-[#151520]/60 px-4 py-2 text-sm text-[#E8B4B8] backdrop-blur-sm">
            🔒 100% 私密包裝 · 匿名配送
          </div>
          
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white sm:text-6xl md:text-7xl">
            探索
            <span className="text-gradient"> 私密愉悅</span>
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg text-[#8B8B9E]">
            嚴選全球頂級情趣用品，為你開啟感官新境界。
            <br className="hidden sm:block" />
            在慾所，每一次探索都是一場專屬於你的私密旅程。
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#products"
              className="pulse-glow rounded-full bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] px-8 py-4 font-semibold text-white shadow-lg transition-all hover:shadow-[#FF2D6F]/50"
            >
              開始探索 ✨
            </a>
            <a
              href="#categories"
              className="rounded-full border border-[#E8B4B8]/30 px-8 py-4 font-medium text-[#E8B4B8] backdrop-blur-sm transition-all hover:bg-[#E8B4B8]/10 hover:border-[#E8B4B8]/50"
            >
              瀏覽分類
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-[#E8B4B8]/10 pt-8">
            {[
              { value: '200+', label: '精選商品' },
              { value: '50K+', label: '滿意用戶' },
              { value: '99%', label: '私密好評' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#E8B4B8] sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-sm text-[#8B8B9E]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="bg-gradient-section py-20 relative">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">探索專區</h2>
            <p className="text-[#8B8B9E]">找到最適合你的私密體驗</p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.color} p-8 transition-all hover:scale-[1.02] hover:shadow-xl`}
              >
                <div className="relative z-10">
                  <div className="mb-4 text-4xl">{cat.icon}</div>
                  <h3 className="mb-2 text-xl font-bold text-white">{cat.name}</h3>
                  <p className="mb-4 text-sm text-white/70">{cat.description}</p>
                  <span className="text-xs text-white/50">{cat.items} 件商品 →</span>
                </div>
                <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/5 transition-transform group-hover:scale-150" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Products */}
      <section className="bg-gradient-section py-20 relative">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FF2D6F]/20 px-3 py-1 text-sm text-[#FF2D6F]">
                🔥 熱銷排行
              </div>
              <h2 className="text-3xl font-bold text-white">本月最受歡迎</h2>
            </div>
            <a href="#products" className="text-sm text-[#E8B4B8] hover:underline">
              查看全部 →
            </a>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hotProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <section className="bg-gradient-section py-20 relative">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-sm text-[#D4AF37]">
                  🆕 新品上架
                </div>
                <h2 className="text-3xl font-bold text-white">最新到貨</h2>
              </div>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {newProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Products with Filter */}
      <section id="products" className="bg-gradient-section py-20 relative">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">全部商品</h2>
            <p className="mb-8 text-[#8B8B9E]">精心挑選，只為最好的體驗</p>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { id: 'all', label: '全部' },
                { id: 'male', label: '男用' },
                { id: 'female', label: '女用' },
                { id: 'couples', label: '情侶' },
                { id: 'accessories', label: '周邊' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                    activeCategory === tab.id
                      ? 'bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] text-white'
                      : 'border border-[#8B8B9E]/20 text-[#8B8B9E] hover:border-[#E8B4B8]/50 hover:text-[#E8B4B8]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-t border-[#E8B4B8]/10 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: '🔒', title: '私密包裝', desc: '無標識包裝，保護你的隱私' },
              { icon: '🚚', title: '快速配送', desc: '24小時內發貨，全程保密' },
              { icon: '✅', title: '正品保證', desc: '100%原裝正品，品質保障' },
              { icon: '🔄', title: '無憂退換', desc: '7天無理由退換，安心購買' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-[#151520] p-6 text-center">
                <div className="mb-4 text-4xl">{item.icon}</div>
                <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-[#8B8B9E]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E8B4B8]/10 bg-[#0A0A0F] py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 text-2xl font-bold text-gradient">慾所</div>
              <p className="text-sm text-[#8B8B9E]">探索私密愉悅，發現感官新境界。</p>
            </div>
            
            {[
              {
                title: '商品分類',
                links: ['男用專區', '女用專區', '情侶專區', '情趣周邊'],
              },
              {
                title: '客戶服務',
                links: ['配送說明', '退換政策', '隱私保護', '常見問題'],
              },
              {
                title: '關於我們',
                links: ['品牌故事', '聯繫我們', '加入我們', '合作夥伴'],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 font-semibold text-white">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-[#8B8B9E] transition-colors hover:text-[#E8B4B8]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="mt-12 border-t border-[#E8B4B8]/10 pt-8 text-center text-sm text-[#8B8B9E]">
            <p>© 2025 慾所 YuSuo. All rights reserved. 🔞 本網站僅限 18 歲以上人士訪問。</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
