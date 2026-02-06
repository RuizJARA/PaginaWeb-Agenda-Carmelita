import React from 'react'
import { render, screen } from '@testing-library/react'
import { RoomCard } from '@/app/components/stay/RoomCard'
import { ROOMS } from '@/app/lib/constants'

describe('RoomCard', () => {
  const room = ROOMS[0]

  it('renders room information correctly', () => {
    render(<RoomCard room={room} />)
    expect(screen.getByText(room.name)).toBeInTheDocument()
    expect(screen.getByText(room.description)).toBeInTheDocument()
    expect(screen.getByText(`${room.capacity} personas`)).toBeInTheDocument()
  })

  it('displays room features', () => {
    render(<RoomCard room={room} />)
    room.features.forEach((feature) => {
      expect(screen.getByText(feature)).toBeInTheDocument()
    })
  })

  it('shows promo badge when showPromo is true', () => {
    render(<RoomCard room={room} showPromo={true} promoText="Popular" />)
    expect(screen.getByText('Popular')).toBeInTheDocument()
  })

  it('does not show promo badge when showPromo is false', () => {
    render(<RoomCard room={room} showPromo={false} />)
    expect(screen.queryByText('Popular')).not.toBeInTheDocument()
  })

  it('displays amueblada text', () => {
    render(<RoomCard room={room} />)
    expect(screen.getByText(/amueblada/i)).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(<RoomCard room={room} className="custom-class" />)
    const card = container.querySelector('.MuiCard-root')
    expect(card).toHaveClass('custom-class')
  })
})
