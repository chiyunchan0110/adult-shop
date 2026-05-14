'use client';

import { useState } from 'react';
import { useCart } from '../../components/CartContext';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard';

interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  content: string;
  images?: string[];
}

const mockReviews: Review[] = [
  {
    id: 'r1',
    user: '匿名用戶',
    avatar: '👤',
    rating: 5,
    date: '2025-05-10',
    content: '質感很好，包裝也很私密，完全看不出來是什麼。使用體驗超出預期，會回購！',
  },
  {
    id: 'r2',
    user: '匿名用戶',
    avatar: '👤',
    rating: 4,
    date: '2025-05-08',
    content: '產品不錯，就是快遞稍微慢了一點。整體還是滿意的。',
  },
  {
    id: 'r3',
    user: '匿名用戶',
    avatar: '👤',
    rating: 5,
    date: '2025-05-05',
    content: '第一次購買這類產品，客服很耐心解答，產品質量也很好，推薦給新手！',
  },
];

const mockSpecs = [
  { label: '材質', value: '醫用級硅膠 / TPE' },
  { label: '尺寸', value: '參考商品詳情' },
  { label: '重量', value: '約 200g' },
  { label: '功能', value: '多頻震動 / 防水' },
  { label: '供電', value: 'USB 充電' },
  { label: '保修', value: '一年質保' },
];

interface ProductDetailProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    tags: string[];
    rating: number;
    reviews: number;
    isNew?: boolean;
    isHot?: boolean;
  };
}

export default function ProductDetailClient({ product }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  // Mock multiple images
  const images = [product.image, product.image, product.image];

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#12101A]">
      {/* Breadcrumb */}
      <div className="border-b border-[#E8B4B8]/10 bg-[#12101A]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <a href="/" className="text-[#8B8B9E] transition-colors hover:text-[#E8B4B8]">
              首頁
            </a>
            <span className="text-[#8B8B9E]">/</span>
            <span className="text-[#E8B4B8]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E]">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                {product.isNew && (
                  <span className="rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-semibold text-black">
                    新品
                  </span>
                )}
                {product.isHot && (
                  <span className="rounded-full bg-[#FF2D6F] px-3 py-1 text-xs font-semibold text-white">
                    熱銷
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative h-20 w-20 overflow-hidden rounded-xl transition-all ${
                    selectedImage === idx
                      ? 'ring-2 ring-[#FF2D6F] ring-offset-2 ring-offset-[#12101A]'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            {/* Title & Rating */}
            <div>
              <p className="mb-2 text-sm text-[#8B8B9E]">{product.category}</p>
              <h1 className="mb-3 text-3xl font-bold text-white">{product.name}</h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'text-[#D4AF37]' : 'text-[#8B8B9E]/30'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[#E8B4B8]">{product.rating}</span>
                <span className="text-[#8B8B9E]">({product.reviews} 條評價)</span>
              </div>
            </div>

            {/* Price */}
            <div className="rounded-2xl bg-gradient-to-r from-[#2A2640] to-[#1E1B2E] p-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-[#E8B4B8]">¥{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-[#8B8B9E] line-through">¥{product.originalPrice}</span>
                )}
                {product.originalPrice && (
                  <span className="rounded-full bg-[#FF2D6F]/20 px-2 py-1 text-sm text-[#FF2D6F]">
                    省 ¥{product.originalPrice - product.price}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-white">數量：</span>
              <div className="flex items-center rounded-xl bg-[#1E1B2E]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-white transition-colors hover:text-[#E8B4B8]"
                >
                  -
                </button>
                <span className="w-12 text-center text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-white transition-colors hover:text-[#E8B4B8]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="pulse-glow flex-1 rounded-xl bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] py-4 font-semibold text-white shadow-lg transition-all hover:shadow-[#FF2D6F]/50"
              >
                🛒 加入購物車
              </button>
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`rounded-xl px-6 py-4 transition-all ${
                  isLiked
                    ? 'bg-[#FF2D6F] text-white'
                    : 'border border-[#E8B4B8]/30 bg-transparent text-[#E8B4B8] hover:bg-[#E8B4B8]/10'
                }`}
              >
                {isLiked ? '❤️' : '🤍'}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🔒', text: '私密包裝' },
                { icon: '🚚', text: '24h 發貨' },
                { icon: '✅', text: '正品保證' },
                { icon: '🔄', text: '7天退換' },
              ].map((badge) => (
                <div key={badge.text} className="flex items-center gap-2 rounded-xl bg-[#1E1B2E]/60 px-4 py-3">
                  <span>{badge.icon}</span>
                  <span className="text-sm text-[#8B8B9E]">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="flex gap-6 border-b border-[#E8B4B8]/10">
            {[
              { id: 'description', label: '商品描述' },
              { id: 'specs', label: '規格參數' },
              { id: 'reviews', label: `用戶評價 (${product.reviews})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`border-b-2 pb-4 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'border-[#FF2D6F] text-[#FF2D6F]'
                    : 'border-transparent text-[#8B8B9E] hover:text-[#E8B4B8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="space-y-4 text-[#8B8B9E]">
                <p>{product.description}</p>
                <p>
                  本產品採用優質材料製作，通過嚴格質量檢測，確保安全舒適的使用體驗。
                  適合各類用戶使用，無論是初次嘗試還是資深玩家都能找到樂趣。
                </p>
                <div className="rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] p-6">
                  <h3 className="mb-4 text-lg font-semibold text-white">產品特點</h3>
                  <ul className="space-y-2">
                    {product.tags.map((tag: string) => (
                      <li key={tag} className="flex items-center gap-2">
                        <span className="text-[#FF2D6F]">✦</span>
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {mockSpecs.map((spec) => (
                    <div key={spec.label} className="flex justify-between border-b border-[#E8B4B8]/10 pb-3">
                      <span className="text-[#8B8B9E]">{spec.label}</span>
                      <span className="text-white">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {mockReviews.map((review) => (
                  <div key={review.id} className="rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#12101A] text-xl">
                          {review.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-white">{review.user}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`h-4 w-4 ${i < review.rating ? 'text-[#D4AF37]' : 'text-[#8B8B9E]/30'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-[#8B8B9E]">{review.date}</span>
                    </div>
                    <p className="text-[#8B8B9E]">{review.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 border-t border-[#E8B4B8]/10 pt-12">
            <h2 className="mb-8 text-2xl font-bold text-white">相關推薦</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
