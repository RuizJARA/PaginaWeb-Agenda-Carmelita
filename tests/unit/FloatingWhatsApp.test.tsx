import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { FloatingWhatsApp } from '@/app/components/ui/FloatingWhatsApp'

// Mock window.open
const mockOpen = jest.fn()
window.open = mockOpen

describe('FloatingWhatsApp', () => {
  beforeEach(() => {
    mockOpen.mockClear()
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  it('renders WhatsApp button', () => {
    render(<FloatingWhatsApp />)
    expect(screen.getByLabelText(/contactar por whatsapp/i)).toBeInTheDocument()
  })

  it('becomes visible after delay', async () => {
    const { container } = render(<FloatingWhatsApp />)
    const button = container.querySelector('button')
    
    expect(button).toHaveClass('opacity-0')
    
    jest.advanceTimersByTime(1000)
    
    await waitFor(() => {
      expect(button).toHaveClass('opacity-100')
    })
  })

  it('opens WhatsApp link on click', async () => {
    render(<FloatingWhatsApp />)
    const button = screen.getByLabelText(/contactar por whatsapp/i)
    
    // Advance timers to make button visible
    jest.advanceTimersByTime(1000)
    
    button.click()
    
    await waitFor(() => {
      expect(mockOpen).toHaveBeenCalledWith(
        expect.stringContaining('wa.me/573013851608'),
        '_blank',
        'noopener,noreferrer'
      )
    })
  })

  it('includes encoded message in WhatsApp URL', async () => {
    render(<FloatingWhatsApp />)
    const button = screen.getByLabelText(/contactar por whatsapp/i)
    
    jest.advanceTimersByTime(1000)
    button.click()
    
    await waitFor(() => {
      expect(mockOpen).toHaveBeenCalledWith(
        expect.stringContaining('text='),
        '_blank',
        'noopener,noreferrer'
      )
    })
  })

  it('has correct styling classes', () => {
    const { container } = render(<FloatingWhatsApp />)
    const button = container.querySelector('button')
    
    expect(button).toHaveClass(
      'fixed',
      'bottom-6',
      'right-6',
      'z-50',
      'bg-[#25D366]'
    )
  })
})
