import { useState } from 'react';
import { CheckCircle2, Flame, Plus, Search, Sparkles, Target } from 'lucide-react';
import {
  Button,
  Card,
  Input,
  Modal,
  PageHeader,
  ProgressBar,
  StatCard,
  StatusBadge,
} from '../components/index.js';

function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sampleText, setSampleText] = useState('');

  return (
    <div className="hf-stack">
      <PageHeader
        eyebrow="UI Foundation"
        title="HabitFlow Design System"
        subtitle="Minimal sage-green and warm off-white component library built for clarity, calm focus, and responsive layouts."
        actions={
          <>
            <Button variant="secondary" icon={Sparkles}>
              Tokens Ready
            </Button>
            <Button variant="primary" icon={Plus} onClick={() => setIsModalOpen(true)}>
              Open Sample Modal
            </Button>
          </>
        }
      />

      <section className="hf-grid hf-grid--3">
        <StatCard
          label="StatCard Example"
          value="86%"
          icon={Target}
          trend="+4%"
          trendTone="positive"
          hint="Sample metric tile with sage accent"
        />
        <StatCard
          label="Consistency"
          value="14 Days"
          icon={Flame}
          trend="Active"
          trendTone="neutral"
          hint="Hoverable white card with soft border"
        />
        <StatCard
          label="Completed"
          value="12 / 15"
          icon={CheckCircle2}
          trend="On Track"
          trendTone="positive"
          hint="Responsive 3-column to 1-column grid"
        />
      </section>

      <section className="hf-grid hf-grid--2">
        <Card
          title="Buttons & Badges"
          subtitle="Consistent action hierarchy and soft status pills"
          action={<StatusBadge variant="ok" label="Reusable" />}
        >
          <div className="hf-stack hf-stack--md">
            <div className="hf-row">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="hf-row">
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="secondary" size="md">
                Medium
              </Button>
              <Button variant="primary" size="lg">
                Large
              </Button>
            </div>
            <div className="hf-row">
              <StatusBadge variant="ok" label="Healthy" />
              <StatusBadge variant="pending" label="In Progress" />
              <StatusBadge variant="error" label="Attention" />
            </div>
          </div>
        </Card>

        <Card
          title="Inputs & Progress Indicators"
          subtitle="Accessible form fields and smooth progress bars"
        >
          <div className="hf-stack hf-stack--md">
            <Input
              label="Sample Input"
              placeholder="Search habits or routines..."
              icon={Search}
              value={sampleText}
              onChange={(event) => setSampleText(event.target.value)}
              hint="Supports labels, icons, hints, and validation states."
            />
            <Input
              label="Validation Example"
              placeholder="Enter habit title"
              defaultValue=""
              error="This field shows how inline errors render."
            />
            <ProgressBar label="Primary Progress" value={72} tone="primary" />
            <ProgressBar label="Success Progress" value={90} tone="success" size="sm" />
          </div>
        </Card>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Reusable Modal Component"
        subtitle="Supports keyboard Escape closing, backdrop dismiss, and footer actions."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <div className="hf-stack hf-stack--sm">
          <Input
            label="Example Modal Field"
            placeholder="Type here to test focus state..."
          />
        </div>
      </Modal>
    </div>
  );
}

export default HomePage;
