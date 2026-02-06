import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CTASection } from '@/app/components/ui/CTASection'

describe('CTASection', () => {
  const mockPrimaryClick = jest.fn()
  const mockSecondaryClick = jest.fn()

  const defaultProps = {
    title: 'Test Title',
    primaryAction: {
      label: 'Primary Action',
      onClick: mockPrimaryClick,
    },
  }

  beforeEach(() => {
    mockPrimaryClick.mockClear()
    mockSecondaryClick.mockClear()
  })

  it('renders title correctly', () => {
    render(<CTASection {...defaultProps} />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
  })

  it('renders description when provided', () => {
    render(<CTASection {...defaultProps} description="Test description" />)
    expect(screen.getByText('Test description')).toBeInTheDocument()
  })

  it('does not render description when not provided', () => {
    const { container } = render(<CTASection {...defaultProps} />)
    expect(container.querySelector('p')).not.toBeInTheDocument()
  })

  it('renders primary action button', () => {
    render(<CTASection {...defaultProps} />)
    expect(screen.getByRole('button', { name: /primary action/i })).toBeInTheDocument()
  })

  it('calls primary action onClick when clicked', async () => {
    const user = userEvent.setup()
    render(<CTASection {...defaultProps} />)
    
    await user.click(screen.getByRole('button', { name: /primary action/i }))
    expect(mockPrimaryClick).toHaveBeenCalledTimes(1)
  })

  it('renders secondary action when provided', () => {
    render(
      <CTASection
        {...defaultProps}
        secondaryAction={{
          label: 'Secondary Action',
          onClick: mockSecondaryClick,
        }}
      />
    )
    expect(screen.getByRole('button', { name: /secondary action/i })).toBeInTheDocument()
  })

  it('calls secondary action onClick when clicked', async () => {
    const user = userEvent.setup()
    render(
      <CTASection
        {...defaultProps}
        secondaryAction={{
          label: 'Secondary Action',
          onClick: mockSecondaryClick,
        }}
      />
    )
    
    await user.click(screen.getByRole('button', { name: /secondary action/i }))
    expect(mockSecondaryClick).toHaveBeenCalledTimes(1)
  })

  it('applies custom className', () => {
    const { container } = render(<CTASection {...defaultProps} className="custom-class" />)
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('uses outline variant for secondary action by default', () => {
    render(
      <CTASection
        {...defaultProps}
        secondaryAction={{
          label: 'Secondary',
          onClick: mockSecondaryClick,
        }}
      />
    )
    const secondaryButton = screen.getByRole('button', { name: /secondary/i })
    expect(secondaryButton).toHaveClass('border-2', 'border-primary-green')
  })
})
