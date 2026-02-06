'use client'

import React from 'react'
import {
  SportsSoccer,
  LocalParking,
  Wc,
} from '@mui/icons-material'

const iconMap: Record<string, React.ComponentType<{ sx?: { fontSize?: string; color?: string } }>> = {
  sports_soccer: SportsSoccer,
  local_parking: LocalParking,
  wc: Wc,
}

export const IconMapper: React.FC<{ iconName: string; className?: string }> = ({
  iconName,
  className,
}) => {
  const IconComponent = iconMap[iconName] || SportsSoccer

  // Extract fontSize and color from className if present
  const fontSize = className?.includes('text-4xl') ? '3rem' : '1.5rem'
  const color = className?.includes('text-primary-green') ? '#7BAE8C' : undefined

  return (
    <IconComponent
      sx={{
        fontSize,
        color,
      }}
    />
  )
}
