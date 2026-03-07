import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger'
}

export function Button({ className = '', variant = 'secondary', ...props }: Props) {
  const base =
    'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-400/50 disabled:opacity-50 disabled:cursor-not-allowed sm:min-h-0 sm:min-w-0'

  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-sky-500 to-pink-500 hover:from-sky-600 hover:to-pink-600 text-white shadow-sm'
      : variant === 'danger'
        ? 'bg-pink-500 hover:bg-pink-600 text-white'
        : 'bg-white border border-sky-200 text-slate-700 hover:bg-sky-50 hover:border-sky-300'

  return <button className={`${base} ${styles} ${className}`.trim()} {...props} />
}
