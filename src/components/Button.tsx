import type { AnchorHTMLAttributes } from 'react'

type Variant = 'solid' | 'line' | 'berry'
type Size = 'md' | 'lg' | 'xl'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-text font-semibold no-underline cursor-pointer select-none transition-[transform,box-shadow,background-color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2'
const variants: Record<Variant, string> = {
  solid:
    'border-2 border-mochi-ink bg-mochi-accent text-mochi-accent-ink shadow-[0_4px_0_var(--color-ink)] hover:-translate-y-0.5 hover:bg-mochi-berry-deep hover:shadow-[0_6px_0_var(--color-ink)] active:translate-y-[3px] active:shadow-[0_1px_0_var(--color-ink)] focus-visible:outline-(--color-focus)',
  berry:
    'border-2 border-mochi-snow bg-mochi-berry text-mochi-bean shadow-[0_4px_0_var(--flavor-snow)] hover:-translate-y-0.5 hover:bg-mochi-yolk hover:shadow-[0_6px_0_var(--flavor-snow)] active:translate-y-[3px] active:shadow-[0_1px_0_var(--flavor-snow)] focus-visible:outline-(--flavor-yolk)',
  line: 'border-2 border-transparent px-2 text-mochi-ink underline decoration-2 underline-offset-[0.25em] hover:bg-mochi-yolk focus-visible:outline-(--color-focus)',
}
const sizes: Record<Size, string> = {
  md: 'min-h-11 px-6 text-base',
  lg: 'min-h-[52px] px-6 text-xl',
  xl: 'min-h-[60px] px-6 text-lg sm:min-h-[72px] sm:px-10 sm:text-2xl',
}

export function Button({ variant = 'solid', size = 'md', className = '', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size }) {
  return <a className={`${base} ${variants[variant]} ${sizes[size]} ${variant === 'line' ? 'px-2' : ''} ${className}`} {...rest} />
}
