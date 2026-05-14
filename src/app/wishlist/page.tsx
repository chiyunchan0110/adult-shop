'use client';

import { useRouter } from 'next/navigation';
import { useWishlist } from '../components/WishlistContext';
import { useCart } from '../components/CartContext';
import { products } from '../data/products';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const router = useRouter();

  const wishlistProducts = products.filter((p) => items.includes(p.id));

  return (
    <div className="min-h-screen bg-[#12101A] pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">我的心願單 ❤️</h1>
          <p className="text-[#8B8B9E]">共 {items.length} 件商品</p>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="mb-4 text-6xl">💔</div>
            <p className="mb-4 text-[#8B8B9E]">心願單是空的</p>
            <button
              onClick={() => router.push('/')}
              className="rounded-xl bg-gradient-to-r from-[#FF2D6F] to-[#E8B4B8] px-6 py-3 font-semibold text-white"
            >
              去逛逛
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#2A2640] to-[#1E1B2E] border border-[#E8B4B8]/10"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 rounded-full bg-[#FF2D6F] p-2 text-white transition-all hover:bg-[#FF2D6F]/80"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-4">
                  <p className="mb-1 text-xs text-[#8B8B9E]">{product.category}</p>
                  <h3 className="mb-2 text-sm font-medium text-white">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-[#E8B4B8]">¥{product.price}</span>
                      {product.originalPrice && (
                        <span className="ml-2 text-sm text-[#8B8B9E] line-through">¥{product.originalPrice}</span>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          category: product.category,
                        });
                      }}
                      className="rounded-full bg-[#FF2D6F] p-2 text-white transition-all hover:bg-[#FF2D6F]/80"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
