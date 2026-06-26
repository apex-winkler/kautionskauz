import Link from 'next/link';
import { cn } from '@/lib/utils';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'ghost' | 'emerald';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  children: React.ReactNode;
  className?: string;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * Button – Link- oder Button-Variante mit drei Stilrichtungen.
 *
 * @example
 * <Button variant="primary" href="/auth?tab=register">Registrieren</Button>
 * <Button variant="ghost" onClick={handleClick}>Mehr</Button>
 */
export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary';
  const size = props.size ?? 'md';
  const showArrow = props.showArrow ?? variant === 'primary';

  const classes = cn(
    styles.btn,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    props.className
  );

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes} data-cursor="hover">
        {props.children}
        {showArrow && <span className={styles.arrow}>→</span>}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
      data-cursor="hover"
    >
      {props.children}
      {showArrow && <span className={styles.arrow}>→</span>}
    </button>
  );
}