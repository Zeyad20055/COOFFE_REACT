// ===== Reusable Button Component =====

const variants = {
  primary:   'bg-coffee-500 hover:bg-coffee-600 text-white shadow-sm hover:shadow-md',
  secondary: 'bg-transparent border-2 border-coffee-500 text-coffee-500 hover:bg-coffee-500 hover:text-white',
  danger:    'bg-red-500 hover:bg-red-600 text-white',
  ghost:     'bg-transparent text-coffee-600 hover:bg-coffee-50',
  forest:    'bg-forest-500 hover:bg-forest-600 text-white shadow-sm',
  amber:     'bg-amber-cafe hover:bg-orange-500 text-white shadow-sm',
};

const sizes = {
  sm:   'px-3 py-1.5 text-sm',
  md:   'px-5 py-2.5 text-sm',
  lg:   'px-7 py-3 text-base',
  icon: 'p-2',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        font-body font-medium rounded-xl
        transition-all duration-200 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          جاري التحميل...
        </>
      ) : children}
    </button>
  );
};

export default Button;
