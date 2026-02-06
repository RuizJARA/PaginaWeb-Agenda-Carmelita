import type { Meta, StoryObj } from '@storybook/react'
import { PriceCard } from '@/app/components/stay/PriceCard'

const meta: Meta<typeof PriceCard> = {
  title: 'Stay/PriceCard',
  component: PriceCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof PriceCard>

export const Default: Story = {}
