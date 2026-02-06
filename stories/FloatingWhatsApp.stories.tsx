import type { Meta, StoryObj } from '@storybook/react'
import { FloatingWhatsApp } from '@/app/components/ui/FloatingWhatsApp'

const meta: Meta<typeof FloatingWhatsApp> = {
  title: 'UI/FloatingWhatsApp',
  component: FloatingWhatsApp,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof FloatingWhatsApp>

export const Default: Story = {
  decorators: [
    (Story) => (
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        <div style={{ padding: '2rem' }}>
          <h1>Scroll to see the floating WhatsApp button</h1>
          <p>The button appears in the bottom right corner</p>
        </div>
        <Story />
      </div>
    ),
  ],
}
