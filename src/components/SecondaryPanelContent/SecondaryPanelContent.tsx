import React from 'react';
import styles from './SecondaryPanelContent.module.css';
import { Button } from '../Button/Button';
import { PromptBox } from '../PromptBox/PromptBox';

interface SecondaryPanelContentProps {
  stepTitle: string;
  stepDescription: string;
  prompt?: string;
  onCopy?: () => void;
  onBuildInLovable?: () => void;
  onItWorked?: () => void;
  onError?: () => void;
  onAddScreenshot?: () => void;
}

export const SecondaryPanelContent: React.FC<SecondaryPanelContentProps> = ({
  stepTitle,
  stepDescription,
  prompt,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.stepInfo}>
        <h3 className={styles.stepTitle}>{stepTitle}</h3>
        <p className={styles.stepDescription}>{stepDescription}</p>
      </div>

      {prompt && (
        <div className={styles.promptSection}>
          <PromptBox content={prompt} onCopy={onCopy} />
        </div>
      )}

      <div className={styles.actions}>
        <Button variant="primary" onClick={onCopy}>
          Copy
        </Button>
        <Button variant="secondary" onClick={onBuildInLovable}>
          Build in Lovable
        </Button>
      </div>

      <div className={styles.feedbackActions}>
        <Button variant="success" onClick={onItWorked}>
          It Worked
        </Button>
        <Button variant="warning" onClick={onError}>
          Error
        </Button>
        <Button variant="secondary" onClick={onAddScreenshot}>
          Add Screenshot
        </Button>
      </div>
    </div>
  );
};
