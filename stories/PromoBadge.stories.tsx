import type { Meta, StoryObj } from '@storybook/react'
import { PromoBadge } from '@/app/components/stay/PromoBadge'

const meta: Meta<typeof PromoBadge> = {
  title: 'Stay/PromoBadge',
  component: PromoBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['discount', 'offer', 'scarcity'],
    },
  },
}

export default meta
type Story = StoryObj<typeof PromoBadge>

export const Discount: Story = {
  args: {
    text: '10% OFF',
    variant: 'discount',
  },
}

export const Offer: Story = {
  args: {
    text: 'Oferta especial',
    variant: 'offer',
  },
}

export const Scarcity: Story = {
  args: {
    text: 'Cupos limitados',
    variant: 'scarcity',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <PromoBadge text="10% Descuento" variant="discount" />
      <PromoBadge text="Oferta Especial" variant="offer" />
      <PromoBadge text="Últimas habitaciones" variant="scarcity" />
      <PromoBadge text="Cupos limitados" variant="scarcity" />
    </div>
  ),
}
