import { products } from '../../data/products';
import ProductDetailClient from './ProductDetailClient';

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-[#12101A] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">商品不存在</h1>
          <a href="/" className="text-[#E8B4B8] hover:underline">返回首頁</a>
        </div>
      </div>
    );
  }
  
  return <ProductDetailClient product={product} />;
}
