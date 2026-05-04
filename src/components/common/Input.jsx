// ===== Reusable Input Component =====

const Input = ({
  label,
  name,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error = '',
  icon = null,
  required = false,
  disabled = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-coffee-700 mb-1.5 font-arabic">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-coffee-400">
            {icon}
          </div>
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`
            w-full border rounded-xl px-4 py-3 font-arabic text-coffee-800
            placeholder-coffee-300 bg-white
            focus:outline-none focus:ring-2 focus:ring-coffee-400 focus:border-transparent
            transition-all duration-200
            disabled:bg-beige-100 disabled:cursor-not-allowed
            ${icon ? 'pr-10' : ''}
            ${error ? 'border-red-400 ring-1 ring-red-300' : 'border-coffee-200 hover:border-coffee-300'}
          `}
          {...props}
        />
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-red-500 font-arabic flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
};

export default Input;
