import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { AnalyticsDashboard } from '../examples/analytics-dashboard'

const meta = {
  title: 'Examples/Analytics dashboard',
  component: AnalyticsDashboard,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AnalyticsDashboard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-canvas p-4 lg:p-8">
      <AnalyticsDashboard className="mx-auto h-[880px] max-w-[1440px]" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Actions for Olivia Martin' }))
    await expect(within(document.body).getByRole('menu')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await userEvent.click(canvas.getByRole('button', { name: 'Page 2' }))
    await expect(canvas.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page')
  },
}

export const Dark: Story = {
  globals: { theme: 'dark' },
  render: () => (
    <div className="min-h-screen bg-canvas p-4 lg:p-8">
      <AnalyticsDashboard className="mx-auto h-[880px] max-w-[1440px]" />
    </div>
  ),
}
