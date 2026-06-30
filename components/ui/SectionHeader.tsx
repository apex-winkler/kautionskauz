import { cn } from '@/lib/utils';
import styles from './SectionHeader.module.css';

type HeadingTag = 'h1' | 'h2' | 'h3';

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
  /** Reveal-Delay-Klasse (delay-1, delay-2, delay-3) */
  delay?: 0 | 1 | 2 | 3;
  /** Welches Heading-Level gerendert wird. Default h2. Pages ohne Hero sollten h1 wählen. */
  as?: HeadingTag;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  delay = 0,
  as: Tag = 'h2',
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
      <Tag className={styles.title}>{title}</Tag>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
