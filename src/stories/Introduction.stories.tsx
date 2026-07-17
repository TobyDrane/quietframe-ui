import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Check } from 'lucide-react'

import { Badge } from '../components/primitives/badge'
import { Button } from '../components/primitives/button'

const meta = {
  title: 'Introduction/Quietframe UI',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Overview: Story = {
  render: () => (
    <main className="min-h-screen bg-canvas p-8 text-foreground md:p-16">
      <div className="mx-auto max-w-4xl">
        <Badge tone="accent" size="md">v0.1 · React + Tailwind</Badge>
        <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
          Quiet software for content-rich work.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          Quietframe is a dual-theme React component library for native-feeling libraries, note tools, and AI workspaces. It favors restrained borders, functional density, clear hierarchy, and spatially stable assistants.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="primary" size="lg">Open component catalogue <ArrowRight /></Button>
          <Button variant="secondary" size="lg">Browse examples</Button>
        </div>
        <div className="mt-16 grid gap-3 sm:grid-cols-3">
          {[
            ['Semantic tokens', 'Projects inherit the visual language without copying literal values.'],
            ['Light and dark', 'Every component is tuned for both modes, not merely inverted.'],
            ['Composable patterns', 'Primitives combine into sidebars, libraries, and AI sidecars.'],
          ].map(([title, body]) => (
            <section key={title} className="rounded-lg border border-border bg-card p-5 shadow-card">
              <Check className="size-4 text-success" />
              <h2 className="mt-4 text-sm font-semibold">{title}</h2>
              <p className="mt-2 text-xs leading-5 text-muted">{body}</p>
            </section>
          ))}
        </div>
        <section className="mt-12 rounded-lg border border-border bg-panel p-5">
          <p className="font-mono text-xs text-muted">import {'{ Button, NoteCard }'} from '@quietframe/ui'</p>
          <p className="mt-2 font-mono text-xs text-muted">import '@quietframe/ui/styles.css'</p>
        </section>
      </div>
    </main>
  ),
}
