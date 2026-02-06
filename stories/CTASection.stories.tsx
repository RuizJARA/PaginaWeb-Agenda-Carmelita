import type { Meta, StoryObj } from '@storybook/react'
import { CTASection } from '@/app/components/ui/CTASection'

const meta: Meta<typeof CTASection> = {
  title: 'UI/CTASection',
  component: CTASection,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
    },
    description: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof CTASection>

export const Default: Story = {
  args: {
    title: '¿Listo para reservar?',
    description: 'Contacta con nosotros y reserva tu estadía ahora mismo',
    primaryAction: {
      label: 'Reserva ahora',
      onClick: () => alert('Primary action clicked'),
    },
    secondaryAction: {
      label: 'Consulta disponibilidad',
      onClick: () => alert('Secondary action clicked'),
    },
  },
}

export const SingleAction: Story = {
  args: {
    title: 'Reserva tu estadía',
    description: 'Disfruta de la tranquilidad de Finca La Carmelita',
    primaryAction: {
      label: 'Reservar ahora',
      onClick: () => alert('Reserva clicked'),
    },
  },
}

export const WithoutDescription: Story = {
  args: {
    title: 'Reserva ahora',
    primaryAction: {
      label: 'Contactar',
      onClick: () => alert('Contact clicked'),
    },
    secondaryAction: {
      label: 'Más info',
      onClick: () => alert('Info clicked'),
    },
  },
}
