import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border border-transparent ' +
  'font-body font-semibold tracking-[0.01em] leading-none whitespace-nowrap no-underline ' +
  'cursor-pointer transition duration-150 active:translate-y-px ' +
  'disabled:opacity-55 disabled:cursor-not-allowed';

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-[0.95rem] py-[0.45rem] text-[0.85rem]',
  md: 'px-[1.4rem] py-[0.7rem] text-[0.95rem]',
  lg: 'px-[1.9rem] py-[0.9rem] text-[1.02rem]',
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-green text-[#f6f1e6] enabled:hover:bg-green-deep',
  accent: 'bg-rust text-[#f8f0e9] enabled:hover:bg-rust-deep',
  secondary:
    'bg-transparent text-ink border-line-strong enabled:hover:bg-paper-deep enabled:hover:border-taupe',
  ghost: 'bg-transparent text-taupe px-[0.6rem]! enabled:hover:text-rust',
  danger:
    'bg-transparent text-rust-deep border-[rgba(132,69,50,0.35)] ' +
    'enabled:hover:bg-[rgba(154,87,66,0.1)] enabled:hover:border-rust',
};

// lets <Link> share button styling
// eslint-disable-next-line react-refresh/only-export-components
export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  block = false,
  extra?: string
): string {
  return cn(BASE, SIZES[size], VARIANTS[variant], block && 'w-full', extra);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, block, className)} {...props} />
  );
}
