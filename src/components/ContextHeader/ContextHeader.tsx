import React from 'react';
import styles from './ContextHeader.module.css';

interface ContextHeaderProps {
  headline: string;
  subtext?: string;
}

export const ContextHeader: React.FC<ContextHeaderProps> = ({
  headline,
  subtext,
}) => {
  return (
    <section className={styles.contextHeader}>
      <h1 className={styles.headline}>{headline}</h1>
      {subtext && <p className={styles.subtext}>{subtext}</p>}
    </section>
  );
};
