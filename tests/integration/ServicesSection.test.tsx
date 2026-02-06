import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ServicesSection } from '@/app/components/services/ServicesSection'

// Mock window.open
const mockOpen = jest.fn()
window.open = mockOpen

describe('ServicesSection', () => {
  beforeEach(() => {
    mockOpen.mockClear()
  })

  it('renders hero section', () => {
    render(<ServicesSection />)
    expect(screen.getByText(/finca la carmelita/i)).toBeInTheDocument()
  })

  it('renders all service cards', () => {
    render(<ServicesSection />)
    expect(screen.getByText(/cancha de fútbol/i)).toBeInTheDocument()
    expect(screen.getByText(/parqueadero/i)).toBeInTheDocument()
    expect(screen.getByText(/baños/i)).toBeInTheDocument()
  })

  it('renders schedule info', () => {
    render(<ServicesSection />)
    expect(screen.getByText(/horarios de atención/i)).toBeInTheDocument()
    expect(screen.getByText(/Lun-Sáb/i)).toBeInTheDocument()
    expect(screen.getByText(/Dom/i)).toBeInTheDocument()
  })

  it('renders price information', () => {
    render(<ServicesSection />)
    expect(screen.getByText(/precio por hora/i)).toBeInTheDocument()
    expect(screen.getByText(/\$80\.000/i)).toBeInTheDocument()
  })

  it('renders CTA buttons', () => {
    render(<ServicesSection />)
    expect(screen.getByRole('button', { name: /reserva ahora/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /consulta disponibilidad/i })).toBeInTheDocument()
  })

  it('opens WhatsApp on reserve button click', async () => {
    const user = userEvent.setup()
    render(<ServicesSection />)
    
    const reserveButton = screen.getByRole('button', { name: /reserva ahora/i })
    await user.click(reserveButton)
    
    expect(mockOpen).toHaveBeenCalledWith(
      expect.stringContaining('wa.me/573013851608'),
      '_blank',
      'noopener,noreferrer'
    )
  })

  it('opens WhatsApp on availability button click', async () => {
    const user = userEvent.setup()
    render(<ServicesSection />)
    
    const availabilityButton = screen.getByRole('button', { name: /consulta disponibilidad/i })
    await user.click(availabilityButton)
    
    expect(mockOpen).toHaveBeenCalledWith(
      expect.stringContaining('wa.me/573013851608'),
      '_blank',
      'noopener,noreferrer'
    )
  })
})
