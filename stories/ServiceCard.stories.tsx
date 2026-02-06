import type { Meta, StoryObj } from '@storybook/react'
import { ServiceCard } from '@/app/components/services/ServiceCard'

const meta: Meta<typeof ServiceCard> = {
  title: 'Services/ServiceCard',
  component: ServiceCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'text',
      description: 'Material Icons name',
    },
  },
}

export default meta
type Story = StoryObj<typeof ServiceCard>

export const Cancha: Story = {
  args: {
    title: 'Cancha de Fútbol',
    description: 'Cancha de fútbol profesional para disfrutar con amigos y familia',
    icon: 'sports_soccer',
  },
}

export const Parqueadero: Story = {
  args: {
    title: 'Parqueadero',
    description: 'Amplio espacio de parqueo para tu vehículo',
    icon: 'local_parking',
  },
}

export const Banos: Story = {
  args: {
    title: 'Baños',
    description: 'Baños limpios y cómodos para tu comodidad',
    icon: 'wc',
  },
}

export const AllServices: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
      <ServiceCard
        title="Cancha de Fútbol"
        description="Cancha de fútbol profesional para disfrutar con amigos y familia"
        icon="sports_soccer"
      />
      <ServiceCard
        title="Parqueadero"
        description="Amplio espacio de parqueo para tu vehículo"
        icon="local_parking"
      />
      <ServiceCard
        title="Baños"
        description="Baños limpios y cómodos para tu comodidad"
        icon="wc"
      />
    </div>
  ),
}
