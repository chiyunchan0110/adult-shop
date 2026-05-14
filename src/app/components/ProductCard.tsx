'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';

interface Product {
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
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  const isLiked = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLiked) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const handleNavigate = () => {
    router.push(`/product/${product.id}/`);
  };

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] border border-[#E8B4B8]/5 transition-all duration-500 hover:shadow-2xl hover:shadow-[#E8B4B8]/10 hover:border-[#E8B4B8]/20 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleNavigate}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={`h-full w-full object-cover transition-all duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        
        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-t from-[#1E1B2E] via-transparent to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
        
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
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

        {/* Like Button */}
        <button
          onClick={handleLike}
          className={`absolute top-3 right-3 rounded-full p-2 transition-all ${isLiked ? 'bg-[#FF2D6F] text-white' : 'bg-black/50 text-white/70 hover:bg-black/70'}`}
        >
          <svg className="h-4 w-4" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Quick Add Button */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-500 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleAddToCart(e);
            }}
            className="w-full rounded-xl bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] py-3 font-semibold text-white shadow-lg transition-all hover:shadow-[#FF2D6F]/30 active:scale-[0.98]"
          >
            🛒 加入購物車
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-xs text-[#8B8B9E]">{product.category}</span>
          <div className="flex items-center gap-1">
            <svg className="h-3 w-3 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs text-[#8B8B9E]">{product.rating} ({product.reviews})</span>
          </div>
        </div>

        <h3 className="mb-1 text-sm font-medium text-white transition-colors group-hover:text-[#E8B4B8]">{product.name}</h3>
        <p className="mb-3 line-clamp-2 text-xs text-[#8B8B9E]">{product.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#E8B4B8]">¥{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-[#8B8B9E] line-through">¥{product.originalPrice}</span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleAddToCart(e);
            }}
            className="rounded-full bg-[#1E1E2E] p-2 text-[#E8B4B8] transition-all hover:bg-[#FF2D6F] hover:text-white"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
