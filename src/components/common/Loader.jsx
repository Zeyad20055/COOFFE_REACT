// ===== Loader / Spinner Component =====

const Loader = ({ size = 'md', text = 'جاري التحميل...', fullPage = false }) => {
  const sizes = {
    sm:  'w-5 h-5',
    md:  'w-8 h-8',
    lg:  'w-12 h-12',
    xl:  'w-16 h-16',
  };

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <div className={`${sizes[size]} rounded-full border-4 border-beige-200`} />
        <div className={`absolute inset-0 ${sizes[size]} rounded-full border-4 border-coffee-500 border-t-transparent animate-spin`} />
      </div>
      {text && (
        <p className="text-coffee-500 text-sm font-arabic animate-pulse">{text}</p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-beige-100/80 backdrop-blur-sm flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-16">
      {spinner}
    </div>
  );
};

// Skeleton card loader
export const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden animate-pulse">
    <div className="h-48 bg-beige-200" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-beige-200 rounded w-3/4" />
      <div className="h-3 bg-beige-200 rounded w-full" />
      <div className="h-3 bg-beige-200 rounded w-2/3" />
      <div className="flex justify-between items-center pt-2">
        <div className="h-6 bg-beige-200 rounded w-1/4" />
        <div className="h-8 bg-beige-200 rounded-lg w-1/3" />
      </div>
    </div>
  </div>
);

export default Loader;
