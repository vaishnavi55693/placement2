import React from 'react';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  topBar: React.ReactNode;
  contextHeader: React.ReactNode;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  topBar,
  contextHeader,
  children,
  footer,
}) => {
  return (
    <div className={styles.appLayout}>
      {topBar}
      {contextHeader}
      <div className={styles.mainContent}>{children}</div>
      {footer}
    </div>
  );
};
