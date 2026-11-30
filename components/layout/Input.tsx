import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
  className?: string;
}

export default function Input({ placeholder, className, ...props }: InputProps) {
  return (
    <input
      placeholder={placeholder}
      className={`px-3 py-1.5 rounded-lg border border-border text-sm outline-none focus:border-primary ${className ?? ''}`}
      {...props}
    />
  );
}
