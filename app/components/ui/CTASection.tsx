'use client'

import React from 'react'
import { Button, ButtonProps } from './Button'
import { cn } from '@/app/lib/utils'

export interface CTASectionProps {
  title: string
  description?: string
  primaryAction: {
    label: string
    onClick: () => void
    variant?: ButtonProps['variant']
    size?: ButtonProps['size']
  }
  secondaryAction?: {
    label: string
    onClick: () => void
    variant?: ButtonProps['variant']
    size?: ButtonProps['size']
  }
  className?: string
}

export const CTASection: React.FC<CTASectionProps> = ({
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
}) => {
  return (
    <section className={cn('py-12 px-4 bg-primary-beige', className)}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-brown mb-4">
          {title}
        </h2>
        {description && (
          <p className="text-lg text-primary-brown/80 mb-8 max-w-2xl mx-auto">
            {description}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant={primaryAction.variant}
            size={primaryAction.size}
            onClick={primaryAction.onClick}
            className="w-full sm:w-auto"
          >
            {primaryAction.label}
          </Button>
          {secondaryAction && (
            <Button
              variant={secondaryAction.variant || 'outline'}
              size={secondaryAction.size}
              onClick={secondaryAction.onClick}
              className="w-full sm:w-auto"
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
