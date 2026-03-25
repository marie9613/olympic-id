import { validatePassword } from '@/hooks/useAuthFlow'
import styles from '@/styles/components.module.css'

const REQUIREMENTS = [
  { key: 'minLength',  label: 'At least 8 characters'       },
  { key: 'uppercase',  label: 'Contains an uppercase letter' },
  { key: 'lowercase',  label: 'Contains a lowercase letter'  },
  { key: 'number',     label: 'Contains a number'            },
  { key: 'special',    label: 'Contains a special character' },
]

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M4 7l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function EmptyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  )
}

interface PasswordStrengthProps {
  password: string
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const checks = validatePassword(password)

  return (
    <div className={styles.strengthList} aria-label="Password requirements">
      {REQUIREMENTS.map(({ key, label }) => {
        const met = checks[key as keyof typeof checks]
        return (
          <div
            key={key}
            className={`${styles.strengthItem} ${met ? styles['strengthItem--met'] : styles['strengthItem--unmet']}`}
          >
            <span className={styles.strengthDot}>
              {met ? <CheckIcon /> : <EmptyIcon />}
            </span>
            <span>{label}</span>
          </div>
        )
      })}
    </div>
  )
}
