import React from 'react';
import styles from './TopBar.module.css';
import { Badge } from '../Badge/Badge';

export type Status = 'not-started' | 'in-progress' | 'shipped';

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: Status;
}

const statusLabels: Record<Status, string> = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  'shipped': 'Shipped',
};

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
}) => {
  return (
    <header className={styles.topBar}>
      <div className={styles.left}>
        <span className={styles.projectName}>{projectName}</span>
      </div>
      <div className={styles.center}>
        <span className={styles.progress}>
          Step {currentStep} / {totalSteps}
        </span>
      </div>
      <div className={styles.right}>
        <Badge variant={status}>{statusLabels[status]}</Badge>
      </div>
    </header>
  );
};
