import React from 'react'
import { render, screen } from '@testing-library/react'
import { ServiceCard } from '@/app/components/services/ServiceCard'

describe('ServiceCard', () => {
  const defaultProps = {
    title: 'Cancha de Fútbol',
    description: 'Cancha de fútbol profesional',
    icon: 'sports_soccer',
  }

  it('renders correctly', () => {
    render(<ServiceCard {...defaultProps} />)
    expect(screen.getByText('Cancha de Fútbol')).toBeInTheDocument()
    expect(screen.getByText('Cancha de fútbol profesional')).toBeInTheDocument()
  })

  it('displays the icon', () => {
    const { container } = render(<ServiceCard {...defaultProps} />)
    // IconMapper renders Material UI icons, check for SVG elements
    const svgIcon = container.querySelector('svg')
    expect(svgIcon).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(<ServiceCard {...defaultProps} className="custom-class" />)
    const card = container.querySelector('.MuiCard-root')
    expect(card).toHaveClass('custom-class')
  })

  it('has hover effects', () => {
    const { container } = render(<ServiceCard {...defaultProps} />)
    const card = container.querySelector('.MuiCard-root')
    expect(card).toHaveClass('hover:shadow-xl', 'hover:-translate-y-2')
  })
})
