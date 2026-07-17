import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Foundations/Design tokens',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const colors = [
  ['Canvas', 'bg-canvas', '--qf-canvas'],
  ['Background', 'bg-background', '--qf-background'],
  ['Panel', 'bg-panel', '--qf-panel'],
  ['Elevated', 'bg-elevated', '--qf-elevated'],
  ['Card', 'bg-card', '--qf-card'],
  ['Selected', 'bg-selected', '--qf-selected'],
  ['Accent', 'bg-accent', '--qf-accent'],
  ['Folder', 'bg-folder', '--qf-folder'],
  ['Warning', 'bg-warning', '--qf-warning'],
  ['Danger', 'bg-danger', '--qf-danger'],
  ['Success', 'bg-success', '--qf-success'],
]

export const Tokens: Story = {
  render: () => (
    <main className="min-h-screen bg-canvas p-8 text-foreground">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold tracking-[-0.03em]">Design tokens</h1>
        <p className="mt-2 text-sm text-muted">Use the Storybook theme control to inspect every token in light and dark mode.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map(([name, color, token]) => (
            <div key={name} className="overflow-hidden rounded-lg border border-border bg-card shadow-card">
              <div className={`h-24 ${color}`} />
              <div className="border-t border-border p-3">
                <p className="text-xs font-semibold">{name}</p>
                <p className="mt-1 font-mono text-[10px] text-subtle">{token}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <section className="rounded-lg border border-border bg-card p-6 shadow-card">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Typography</p>
            <p className="mt-5 text-3xl font-semibold tracking-[-0.04em]">Native clarity</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted">The system font stack keeps Quietframe familiar on Apple platforms while remaining crisp and neutral elsewhere.</p>
            <p className="mt-5 font-mono text-xs text-muted">SFMono-Regular / ui-monospace</p>
          </section>
          <section className="rounded-lg border border-border bg-card p-6 shadow-card">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Shape & depth</p>
            <div className="mt-5 flex items-end gap-4">
              {[8, 11, 14, 18, 21].map((radius) => (
                <div key={radius} className="flex-1">
                  <div style={{ borderRadius: radius }} className="aspect-square border border-border-strong bg-panel shadow-card" />
                  <p className="mt-2 text-center font-mono text-[10px] text-subtle">{radius}px</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  ),
}
