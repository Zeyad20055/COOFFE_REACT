import { useState, useMemo } from 'react';
import { products, getProductsByCategory } from '../data/products';
import ProductList from '../components/product/ProductList';
import ProductFilter from '../components/product/ProductFilter';

// ===== Menu Page =====

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery,    setSearchQuery]    = useState('');
  const [sortBy,         setSortBy]         = useState('default');

  const filteredProducts = useMemo(() => {
    let result = getProductsByCategory(activeCategory);

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':  result = [...result].sort((a, b) => a.price - b.price);        break;
      case 'price-desc': result = [...result].sort((a, b) => b.price - a.price);        break;
      case 'rating':     result = [...result].sort((a, b) => b.rating - a.rating);      break;
      case 'popular':    result = [...result].sort((a, b) => b.reviews - a.reviews);    break;
      default:           break;
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="page-enter min-h-screen">
      {/* Header */}
      <div className="bg-coffee-800 pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-cafe font-arabic font-medium mb-2">🍽️ اختر ما يعجبك</p>
          <h1 className="font-display text-4xl md:text-5xl text-white mb-3">
            قائمة الطعام
          </h1>
          <p className="text-coffee-300 font-arabic text-lg">
            {products.length} صنف من أشهى الوجبات والمشروبات والحلويات
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter */}
        <ProductFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Sort + Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-coffee-500 font-arabic text-sm">
            {filteredProducts.length} نتيجة
            {searchQuery && ` لـ "${searchQuery}"`}
          </p>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-coffee-200 rounded-xl px-3 py-2 text-sm font-arabic text-coffee-700 bg-white focus:outline-none focus:ring-2 focus:ring-coffee-300"
          >
            <option value="default">الترتيب الافتراضي</option>
            <option value="price-asc">السعر: الأقل أولاً</option>
            <option value="price-desc">السعر: الأعلى أولاً</option>
            <option value="rating">الأعلى تقييماً</option>
            <option value="popular">الأكثر طلباً</option>
          </select>
        </div>

        {/* Products Grid */}
        <ProductList products={filteredProducts} />
      </div>
    </div>
  );
};

export default Menu;
