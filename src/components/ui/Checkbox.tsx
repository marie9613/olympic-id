import { ChangeEvent } from 'react'
import styles from '@/styles/components.module.css'

interface CheckboxProps {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  hasLink?: boolean
  linkText?: string
  linkHref?: string
  required?: boolean
}

export function Checkbox({ id, label, checked, onChange, hasLink, linkText, linkHref, required }: CheckboxProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onChange(e.target.checked)
  }

  // Inject the link into the label text if present
  const labelContent = hasLink && linkText && linkHref
    ? label.replace(
        linkText,
        `<a href="${linkHref}" target="_blank" rel="noopener noreferrer" class="${styles.checkboxLink}">${linkText}</a>`,
      )
    : null

  return (
    <label className={styles.checkboxWrapper} htmlFor={id}>
      <input
        type="checkbox"
        id={id}
        className={styles.checkboxInput}
        checked={checked}
        onChange={handleChange}
        required={required}
        aria-required={required}
      />
      {labelContent ? (
        <span
          className={styles.checkboxLabel}
          dangerouslySetInnerHTML={{ __html: labelContent }}
        />
      ) : (
        <span className={styles.checkboxLabel}>{label}</span>
      )}
    </label>
  )
}
