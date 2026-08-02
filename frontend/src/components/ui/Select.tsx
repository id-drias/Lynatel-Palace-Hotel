import { cn } from '@/lib/utils/cn';

type Props = {
  label: string;
  name: string;
  options: { value: string; label: string }[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ label, name, options, className, ...rest }: Props) {
  return (
    <label className={cn('block', className)}>
      <span className="block text-[0.625rem] uppercase tracking-[0.22em] text-ink-500">
        {label}
      </span>
      <select
        name={name}
        className="mt-2 w-full border-b border-ink-800/20 bg-transparent py-3 text-ink-900 outline-none transition-colors duration-500 focus:border-gold-500"
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
