import ProductCard from './ProductCard';
import { SkeletonCard } from '../common/Loader';

// ===== ProductList Component =====

const ProductList = ({ products, loading = false, emptyMessage = 'لا توجد منتجات' }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🍽️</div>
        <p className="font-arabic text-coffee-500 text-lg">{emptyMessage}</p>
        <p className="font-arabic text-coffee-300 text-sm mt-1">جرب فئة أخرى أو ابحث بكلمة مختلفة</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 animate-fade-in">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
