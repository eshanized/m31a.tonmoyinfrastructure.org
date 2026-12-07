export default function Container({ children, className = '', size = 'default' }) {
  const sizeClasses = {
    narrow: 'max-w-3xl',
    default: 'max-w-[1440px]',
    wide: 'max-w-6xl',
    full: 'max-w-full',
  };

  return (
    <div
      className={`container mx-auto w-full ${sizeClasses[size] || sizeClasses.default} ${className}`}
    >
      {children}
    </div>
  );
}