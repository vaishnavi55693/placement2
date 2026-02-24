import React from 'react';
import styles from './ProofFooter.module.css';
import { Checkbox } from '../Checkbox/Checkbox';

export interface ProofItem {
  id: string;
  label: string;
  checked: boolean;
  proofRequired?: boolean;
}

interface ProofFooterProps {
  items: ProofItem[];
  onItemChange: (id: string, checked: boolean) => void;
}

export const ProofFooter: React.FC<ProofFooterProps> = ({
  items,
  onItemChange,
}) => {
  return (
    <footer className={styles.proofFooter}>
      <div className={styles.container}>
        <h4 className={styles.title}>Proof Checklist</h4>
        <div className={styles.checklistItems}>
          {items.map((item) => (
            <div key={item.id} className={styles.checklistItem}>
              <Checkbox
                id={item.id}
                checked={item.checked}
                onChange={(checked) => onItemChange(item.id, checked)}
                label={item.label}
              />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
