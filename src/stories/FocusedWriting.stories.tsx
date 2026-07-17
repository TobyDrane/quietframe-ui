import type { Meta, StoryObj } from '@storybook/react-vite'

import { FocusedWriting } from '../examples/focused-writing'

const meta = {
  title: 'Examples/Focused writing',
  component: FocusedWriting,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FocusedWriting>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-canvas p-6 xl:p-10">
      <FocusedWriting className="mx-auto h-[870px] max-w-[1440px]" />
    </div>
  ),
}
