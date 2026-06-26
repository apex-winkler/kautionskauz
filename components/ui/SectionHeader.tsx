import { cn } from '@/lib/utils';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
  /** Reveal-Delay-Klasse (delay-1, delay-2, delay-3) */
  delay?: 0 | 1 | 2 | 3;
}

/**
 * SectionHeader – konsistentes Layout für jeden Section-Titel.
 * Zentriert optional, Eyebrow optional, Title + Description darunter.
 *
 * @example
 * <SectionHeader
 *   eyebrow="Über uns"
 *   title="Wir digitalisieren den deutschen Mietkautionsmarkt"
 *   description="Millionen von Mietern legen jedes Jahr Kaution auf Konten, die nichts bringen."
 *   align="center"
 * />
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  delay = 0,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        styles.header,
        align === 'center' && styles.center,
        delay > 0 && `delay-${delay}`,
        'reveal',
        className
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}