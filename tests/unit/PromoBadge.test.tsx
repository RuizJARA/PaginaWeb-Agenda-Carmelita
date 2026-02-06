import React from 'react'
import { render, screen } from '@testing-library/react'
import { PromoBadge } from '@/app/components/stay/PromoBadge'

describe('PromoBadge', () => {
  it('renders badge text correctly', () => {
    render(<PromoBadge text="10% OFF" />)
    expect(screen.getByText('10% OFF')).toBeInTheDocument()
  })

  it('applies discount variant styles', () => {
    const { container } = render(<PromoBadge text="Discount" variant="discount" />)
    const chip = container.querySelector('.MuiChip-root')
    expect(chip).toHaveClass('bg-red-500')
  })

  it('applies offer variant styles', () => {
    const { container } = render(<PromoBadge text="Offer" variant="offer" />)
    const chip = container.querySelector('.MuiChip-root')
    expect(chip).toHaveClass('bg-primary-green')
  })

  it('applies scarcity variant styles', () => {
    const { container } = render(<PromoBadge text="Limited" variant="scarcity" />)
    const chip = container.querySelector('.MuiChip-root')
    expect(chip).toHaveClass('bg-orange-500')
  })

  it('applies custom className', () => {
    const { container } = render(<PromoBadge text="Test" className="custom-class" />)
    const chip = container.querySelector('.MuiChip-root')
    expect(chip).toHaveClass('custom-class')
  })

  it('uses offer variant by default', () => {
    const { container } = render(<PromoBadge text="Default" />)
    const chip = container.querySelector('.MuiChip-root')
    expect(chip).toHaveClass('bg-primary-green')
  })
})
