import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { AccountSettings } from '../examples/account-settings'

const meta = {
  title: 'Examples/Account settings',
  component: AccountSettings,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AccountSettings>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-canvas p-4 lg:p-8">
      <AccountSettings className="mx-auto h-[880px] max-w-[1180px]" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('tab', { name: /Notifications/ }))
    await expect(canvas.getByText('Email notifications')).toBeVisible()
    await userEvent.click(canvas.getByRole('tab', { name: /Profile/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(canvas.getByText('Profile updated')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Delete account' }))
    await expect(within(document.body).getByRole('dialog', { name: 'Delete your account?' })).toBeVisible()
    await userEvent.click(within(document.body).getByRole('button', { name: 'Cancel' }))
  },
}

export const Dark: Story = {
  globals: { theme: 'dark' },
  render: () => (
    <div className="min-h-screen bg-canvas p-4 lg:p-8">
      <AccountSettings className="mx-auto h-[880px] max-w-[1180px]" />
    </div>
  ),
}
