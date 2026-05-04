import { useState } from 'react';
import { categories } from '../../data/products';

// ===== ProductFilter Component =====

const ProductFilter = ({ activeCategory, onCategoryChange, searchQuery, onSearchChange }) => {
  return (
    <div className="space-y-4 mb-8">
      {/* Search Bar */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-coffee-400">
          🔍
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="ابحث في القائمة..."
          className="w-full pr-12 pl-4 py-3 bg-white border border-coffee-200 rounded-xl font-arabic text-coffee-800 placeholder-coffee-300 focus:outline-none focus:ring-2 focus:ring-coffee-400 focus:border-transparent shadow-sm"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute inset-y-0 left-0 pl-4 flex items-center text-coffee-400 hover:text-coffee-600"
          >
            ✕
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`
              flex items-center gap-2 px-5 py-2.5 rounded-xl font-arabic font-medium text-sm
              whitespace-nowrap transition-all duration-200 flex-shrink-0
              ${activeCategory === cat.id
                ? 'bg-coffee-500 text-white shadow-md scale-105'
                : 'bg-white text-coffee-600 hover:bg-coffee-50 shadow-sm border border-coffee-100'
              }
            `}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductFilter;
