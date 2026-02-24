import { useState } from 'react';
import {
  AppLayout,
  TopBar,
  ContextHeader,
  MainLayout,
  SecondaryPanelContent,
  ProofFooter,
  Card,
  Button,
  Input,
  Badge,
  ErrorState,
  EmptyState,
  type ProofItem,
  type Status,
} from './components';

function App() {
  const [proofItems, setProofItems] = useState<ProofItem[]>([
    { id: 'ui-built', label: 'UI Built', checked: false },
    { id: 'logic-working', label: 'Logic Working', checked: false },
    { id: 'test-passed', label: 'Test Passed', checked: false },
    { id: 'deployed', label: 'Deployed', checked: false },
  ]);

  const [currentStatus] = useState<Status>('in-progress');
  const [showError, setShowError] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);

  const handleProofItemChange = (id: string, checked: boolean) => {
    setProofItems((items) =>
      items.map((item) => (item.id === id ? { ...item, checked } : item))
    );
  };

  const samplePrompt = `Create a responsive dashboard layout with:
- A sidebar navigation
- A main content area
- A header with user profile
- Mobile-friendly design`;

  const renderWorkspace = () => {
    if (showError) {
      return (
        <Card padding="lg">
          <ErrorState
            title="Build Failed"
            message="The compilation process encountered an error in your configuration file."
            suggestion="Check your vite.config.ts for syntax errors and ensure all dependencies are installed."
            actionLabel="View Error Log"
            onAction={() => setShowError(false)}
          />
        </Card>
      );
    }

    if (showEmpty) {
      return (
        <Card padding="lg">
          <EmptyState
            title="No Projects Yet"
            message="Start your first project to see it here. Each project will track your progress through the build system."
            actionLabel="Create First Project"
            onAction={() => setShowEmpty(false)}
          />
        </Card>
      );
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <Card>
          <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-sm)' }}>
            Design System Components
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>
            A demonstration of all available components in the KodNest Premium Build System.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-sm)' }}>
                Buttons
              </h4>
              <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="success">Success</Button>
                <Button variant="warning">Warning</Button>
                <Button variant="primary" disabled>Disabled</Button>
              </div>
            </div>

            <div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-sm)' }}>
                Badges
              </h4>
              <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
                <Badge variant="not-started">Not Started</Badge>
                <Badge variant="in-progress">In Progress</Badge>
                <Badge variant="shipped">Shipped</Badge>
              </div>
            </div>

            <div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-sm)' }}>
                Inputs
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', maxWidth: '320px' }}>
                <Input label="Project Name" placeholder="Enter project name" hint="Use lowercase with dashes" />
                <Input label="With Error" placeholder="Enter value" error="This field is required" />
              </div>
            </div>

            <div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-sm)' }}>
                State Demos
              </h4>
              <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
                <Button variant="secondary" onClick={() => setShowError(true)}>Show Error State</Button>
                <Button variant="secondary" onClick={() => setShowEmpty(true)}>Show Empty State</Button>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-sm)' }}>
            Typography Scale
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            <h1>Heading 1 - Serif Display</h1>
            <h2>Heading 2 - Large Title</h2>
            <h3>Heading 3 - Section Title</h3>
            <h4>Heading 4 - Subsection</h4>
            <p>Body text uses a clean sans-serif font at 16-18px with generous line-height for comfortable reading. Maximum width is constrained to 720px for optimal readability.</p>
            <p className="text-secondary">Secondary text for supporting information and metadata.</p>
            <p className="text-muted">Muted text for subtle hints and tertiary information.</p>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <AppLayout
      topBar={
        <TopBar
          projectName="KodNest Premium Build System"
          currentStep={2}
          totalSteps={5}
          status={currentStatus}
        />
      }
      contextHeader={
        <ContextHeader
          headline="Design System Showcase"
          subtext="A calm, intentional, coherent design system built for serious B2C products."
        />
      }
      footer={
        <ProofFooter
          items={proofItems}
          onItemChange={handleProofItemChange}
        />
      }
    >
      <MainLayout
        workspace={renderWorkspace()}
        secondaryPanel={
          <SecondaryPanelContent
            stepTitle="Current Step"
            stepDescription="Review the design system components and verify each element follows the established patterns."
            prompt={samplePrompt}
            onCopy={() => console.log('Copied')}
            onBuildInLovable={() => console.log('Build in Lovable')}
            onItWorked={() => console.log('It worked')}
            onError={() => console.log('Error reported')}
            onAddScreenshot={() => console.log('Add screenshot')}
          />
        }
      />
    </AppLayout>
  );
}

export default App;
