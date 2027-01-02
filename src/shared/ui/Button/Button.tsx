import type { ComponentPropsWithoutRef } from 'react';

import styles from './Button.module.css';

type ButtonProps = ComponentPropsWithoutRef<'button'>;

export function Button({ children, className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={[styles.button, className].filter(Boolean).join(' ')}
      type={type}
    >
      <span className={styles.label}>{children}</span>
    </button>
  );
}
