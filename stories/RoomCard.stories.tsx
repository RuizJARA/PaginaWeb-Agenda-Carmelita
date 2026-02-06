import type { Meta, StoryObj } from '@storybook/react'
import { RoomCard } from '@/app/components/stay/RoomCard'
import { ROOMS } from '@/app/lib/constants'

const meta: Meta<typeof RoomCard> = {
  title: 'Stay/RoomCard',
  component: RoomCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    showPromo: {
      control: 'boolean',
    },
    promoText: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof RoomCard>

export const Default: Story = {
  args: {
    room: ROOMS[0],
    showPromo: false,
  },
}

export const WithPromo: Story = {
  args: {
    room: ROOMS[0],
    showPromo: true,
    promoText: 'Popular',
  },
}

export const Room4People: Story = {
  args: {
    room: ROOMS[0],
    showPromo: true,
    promoText: 'Ideal para familias',
  },
}

export const Room2People: Story = {
  args: {
    room: ROOMS[2],
    showPromo: false,
  },
}

export const AllRooms: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl">
      {ROOMS.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          showPromo={room.id === 'room1'}
          promoText={room.id === 'room1' ? 'Popular' : undefined}
        />
      ))}
    </div>
  ),
}
