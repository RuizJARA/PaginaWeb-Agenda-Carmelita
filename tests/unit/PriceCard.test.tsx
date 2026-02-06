import React from 'react'
import { render, screen } from '@testing-library/react'
import { PriceCard } from '@/app/components/stay/PriceCard'
import { ROOM_PRICES } from '@/app/lib/constants'
import { formatCOP } from '@/app/lib/utils'

describe('PriceCard', () => {
  it('renders price card correctly', () => {
    render(<PriceCard />)
    expect(screen.getByText(/tarifas de estadía/i)).toBeInTheDocument()
  })

  it('displays adult price', () => {
    render(<PriceCard />)
    expect(screen.getByText(/mayores de 12 años/i)).toBeInTheDocument()
    expect(screen.getByText(formatCOP(ROOM_PRICES.adult))).toBeInTheDocument()
  })

  it('displays child price', () => {
    render(<PriceCard />)
    expect(screen.getByText(/menores de 12 años/i)).toBeInTheDocument()
    expect(screen.getByText(formatCOP(ROOM_PRICES.child))).toBeInTheDocument()
  })

  it('shows promotion information', () => {
    render(<PriceCard />)
    expect(screen.getByText(/promociones disponibles/i)).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(<PriceCard className="custom-class" />)
    const card = container.querySelector('.MuiCard-root')
    expect(card).toHaveClass('custom-class')
  })
})
