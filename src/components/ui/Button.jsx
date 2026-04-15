export const Button = ({ children, variant = 'primary', className = '', onClick, ...props }) => {
  const baseStyles = "inline-block font-body font-light text-[11px] tracking-[0.25em] uppercase px-12 py-4 border relative overflow-hidden cursor-pointer transition-colors duration-400";
  
  const getVariantStyles = () => {
    if (variant === 'primary') {
      // Primary buttons on dark backgrounds - always use light colors
      return {
        borderColor: '#FAF8F4',
        color: '#FAF8F4',
        backgroundColor: 'transparent'
      };
    } else {
      // Dark variant uses theme colors
      return {
        borderColor: 'var(--noir)',
        color: 'var(--noir)',
        backgroundColor: 'transparent'
      };
    }
  };

  const variantClasses = variant === 'primary' 
    ? "hover:text-noir before:absolute before:inset-0 before:-translate-x-full before:transition-transform before:duration-400 hover:before:translate-x-0"
    : "before:absolute before:inset-0 before:-translate-x-full before:transition-transform before:duration-400 hover:before:translate-x-0";

  const beforeBg = variant === 'primary' ? { '--before-bg': '#FAF8F4' } : { '--before-bg': 'var(--noir)' };

  return (
    <button 
      className={`${baseStyles} ${variantClasses} ${className} before:bg-[var(--before-bg)]`}
      style={{ ...getVariantStyles(), ...beforeBg }}
      onClick={onClick}
      onMouseEnter={(e) => {
        if (variant === 'dark') {
          e.currentTarget.querySelector('span').style.color = '#FAF8F4';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'dark') {
          e.currentTarget.querySelector('span').style.color = '';
        }
      }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
};
