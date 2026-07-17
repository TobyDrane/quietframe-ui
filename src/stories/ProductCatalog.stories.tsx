import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { ProductCatalog } from '../examples/product-catalog'

const meta = {
  title: 'Examples/Product catalogue',
  component: ProductCatalog,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ProductCatalog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-canvas p-4 lg:p-8">
      <ProductCatalog className="mx-auto h-[880px] max-w-[1440px]" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Add product' }))
    await expect(within(document.body).getByRole('dialog', { name: 'Add a product' })).toBeVisible()
    await userEvent.click(within(document.body).getByRole('button', { name: 'Cancel' }))
    await userEvent.click(canvas.getByRole('tab', { name: 'Archived' }))
    await expect(canvas.getByText('No archived products')).toBeVisible()
  },
}

export const Dark: Story = {
  globals: { theme: 'dark' },
  render: () => (
    <div className="min-h-screen bg-canvas p-4 lg:p-8">
      <ProductCatalog className="mx-auto h-[880px] max-w-[1440px]" />
    </div>
  ),
}
