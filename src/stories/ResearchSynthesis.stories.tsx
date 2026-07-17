import type { Meta, StoryObj } from '@storybook/react-vite'

import { ResearchSynthesis } from '../examples/research-synthesis'

const meta = {
  title: 'Examples/Research synthesis',
  component: ResearchSynthesis,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ResearchSynthesis>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-canvas p-6 xl:p-10">
      <ResearchSynthesis className="mx-auto h-[870px] max-w-[1440px]" />
    </div>
  ),
}
