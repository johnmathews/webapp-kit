import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Button } from './Button.vue'

/**
 * From shadcn-vue, in Quiet's look. The card is brand/design-system/project/components/Button.
 *
 * The kit's four buttons are `default` (the main one), `outline`, `ghost` (quiet) and `destructive`
 * (remove), in the sizes `default` and `icon`. The other variants and sizes keep shadcn-vue's names,
 * so that a part which an app adds from there later still fits.
 *
 * Hover needs both `not-aria-*`: a button that takes no press shows none.
 */
export const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-transparent max-sm:min-w-11',
    'text-[13.5px] leading-none font-semibold whitespace-nowrap select-none',
    'aria-busy:cursor-progress aria-disabled:cursor-not-allowed aria-disabled:opacity-40',
    'transition-[color,background-color,border-color] duration-120 motion-reduce:transition-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  ],
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:not-aria-busy:not-aria-disabled:bg-primary-hover',
        outline:
          'border-input bg-card text-foreground hover:not-aria-busy:not-aria-disabled:bg-muted aria-expanded:bg-muted',
        secondary:
          'bg-secondary text-secondary-foreground hover:not-aria-busy:not-aria-disabled:border-input aria-expanded:border-input',
        ghost: 'text-brand hover:not-aria-busy:not-aria-disabled:bg-muted aria-expanded:bg-muted',
        destructive:
          'bg-error-tint text-destructive hover:not-aria-busy:not-aria-disabled:border-destructive',
        link: 'text-brand underline underline-offset-3',
      },
      // On a phone every button is at least 44px high and wide, whatever its size.
      size: {
        default: 'h-8.5 px-3 max-sm:h-11',
        xs: 'h-6 px-2 max-sm:h-11',
        sm: 'h-7 px-2.5 max-sm:h-11',
        lg: 'h-10 px-4 max-sm:h-11',
        icon: 'size-8.5 max-sm:size-11',
        'icon-xs': 'size-6 max-sm:size-11',
        'icon-sm': 'size-7 max-sm:size-11',
        'icon-lg': 'size-10 max-sm:size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)
export type ButtonVariants = VariantProps<typeof buttonVariants>
