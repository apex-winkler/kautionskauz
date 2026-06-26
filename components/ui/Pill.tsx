import { cn } from '@/lib/utils';
import styles from './Pill.module.css';

interface PillProps {
  children: React.ReactNode;
  variant?: 'default' | 'emerald' | 'dark';
  className?: string;
}

/**
 * Pill – kompakte Vertrauens-Anzeige mit Check-Icon.
 * Verwendung: Trust-Badges im Hero, Feature-Listen, Filter-Tags.
 */
export function Pill({ children, variant = 'default', className }: PillProps) {
  return (
    <span className={cn(styles.pill, styles[variant], className)} data-cursor="hover">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className={styles.icon}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
      {children}
    </span>
  );
}