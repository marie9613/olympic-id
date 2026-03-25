import { ButtonHTMLAttributes } from 'react'
import styles from '@/styles/components.module.css'

type Variant = 'primary' | 'secondary' | 'text'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  fullWidth?: boolean
}

export function Button({ variant = 'primary', fullWidth = true, className = '', children, ...props }: ButtonProps) {
  const cls = [
    styles.btn,
    styles[`btn--${variant}`],
    fullWidth ? styles['btn--full'] : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
