
// Tag.tsx
const Tag = ({
  label,
  variant = 'default',
}: {
  label: string;
  variant?: 'high' | 'medium' | 'low' | 'default' | 'blue' | 'green' | 'purple';
}) => {
  const styles: Record<string, string> = {
    high: 'bg-[#fdeef1] text-[#69091c]',
    medium: 'bg-[#fef3e6] text-[#7c3a00]',
    low: 'bg-[#e8f5e9] text-[#1b5e20]',
    blue: 'bg-[#e8eafd] text-[#3733e3]',
    green: 'bg-[#e8f5e9] text-[#1b5e20]',
    purple: 'bg-[#f3e8fd] text-[#5b00a3]',
    default: 'bg-[#f4f6f8] text-[#6d7382]',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[12px] font-medium whitespace-nowrap ${styles[variant] || styles.default}`}
    >
      {label}
    </span>
  );
};
