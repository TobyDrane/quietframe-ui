import type { Meta, StoryObj } from '@storybook/react-vite'

import { InboxTriage } from '../examples/inbox-triage'

const meta = {
  title: 'Examples/Inbox triage',
  component: InboxTriage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof InboxTriage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-canvas p-6 xl:p-10">
      <InboxTriage className="mx-auto h-[870px] max-w-[1440px]" />
    </div>
  ),
}
