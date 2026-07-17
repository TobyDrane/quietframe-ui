import type { Meta, StoryObj } from '@storybook/react-vite'

import { Dashboard } from '../examples/dashboard'

const meta = {
  title: 'Examples/Dashboard',
  component: Dashboard,
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'responsive' },
  },
} satisfies Meta<typeof Dashboard>

export default meta
type Story = StoryObj<typeof meta>

export const Light: Story = {
  render: () => (
    <div data-theme="light" className="min-h-screen bg-canvas p-6 xl:p-10">
      <Dashboard className="mx-auto h-[870px] max-w-[1440px]" />
    </div>
  ),
}

export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="min-h-screen bg-canvas p-6 xl:p-10">
      <Dashboard className="mx-auto h-[870px] max-w-[1440px]" />
    </div>
  ),
}
