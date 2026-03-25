import styles from '@/styles/components.module.css'

interface DividerProps {
  label?: string
}

export function Divider({ label = 'or' }: DividerProps) {
  return (
    <div className={styles.divider} role="separator" aria-label={label}>
      <div className={styles.dividerLine} />
      <span className={styles.dividerText}>{label}</span>
      <div className={styles.dividerLine} />
    </div>
  )
}
