import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StaySection } from '@/app/components/stay/StaySection'

// Mock window.open
const mockOpen = jest.fn()
window.open = mockOpen

describe('StaySection', () => {
  beforeEach(() => {
    mockOpen.mockClear()
  })

  it('renders section title', () => {
    render(<StaySection />)
    expect(screen.getByText(/nuestras habitaciones/i)).toBeInTheDocument()
  })

  it('renders scarcity badges', () => {
    render(<StaySection />)
    expect(screen.getByText(/cupos limitados/i)).toBeInTheDocument()
    expect(screen.getByText(/últimas habitaciones/i)).toBeInTheDocument()
  })

  it('renders all 5 rooms', () => {
    render(<StaySection />)
    expect(screen.getByText(/habitación 1/i)).toBeInTheDocument()
    expect(screen.getByText(/habitación 2/i)).toBeInTheDocument()
    expect(screen.getByText(/habitación 3/i)).toBeInTheDocument()
    expect(screen.getByText(/habitación 4/i)).toBeInTheDocument()
    expect(screen.getByText(/habitación 5/i)).toBeInTheDocument()
  })

  it('renders rooms grouped by capacity', () => {
    render(<StaySection />)
    expect(screen.getByText(/habitaciones para 4 personas/i)).toBeInTheDocument()
    expect(screen.getByText(/habitaciones para 2 personas/i)).toBeInTheDocument()
  })

  it('renders price card', () => {
    render(<StaySection />)
    expect(screen.getByText(/tarifas de estadía/i)).toBeInTheDocument()
  })

  it('renders promotions section', () => {
    render(<StaySection />)
    expect(screen.getByText(/promociones especiales/i)).toBeInTheDocument()
    expect(screen.getByText(/combo estadía \+ cancha/i)).toBeInTheDocument()
    expect(screen.getByText(/reserva anticipada/i)).toBeInTheDocument()
  })

  it('renders reserve CTA button', () => {
    render(<StaySection />)
    expect(screen.getByRole('button', { name: /reserva tu estadía ahora/i })).toBeInTheDocument()
  })

  it('opens WhatsApp on reserve button click', async () => {
    const user = userEvent.setup()
    render(<StaySection />)
    
    const reserveButton = screen.getByRole('button', { name: /reserva tu estadía ahora/i })
    await user.click(reserveButton)
    
    expect(mockOpen).toHaveBeenCalledWith(
      expect.stringContaining('wa.me/573013851608'),
      '_blank',
      'noopener,noreferrer'
    )
  })
})
