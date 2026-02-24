import React from 'react';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  workspace: React.ReactNode;
  secondaryPanel: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  workspace,
  secondaryPanel,
}) => {
  return (
    <div className={styles.mainLayout}>
      <main className={styles.workspace}>{workspace}</main>
      <aside className={styles.secondaryPanel}>{secondaryPanel}</aside>
    </div>
  );
};
