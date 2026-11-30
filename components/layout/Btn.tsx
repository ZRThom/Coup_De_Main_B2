import { ReactNode } from 'react';
import Link from 'next/link';

interface BtnProps {
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  children: ReactNode;
  className?: string;
}

export default function Btn({ href, type = 'button', children, className }: BtnProps) {
  const classes = `px-3 py-1.5 rounded-lg border border-border cursor-pointer ${className ?? ''}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
