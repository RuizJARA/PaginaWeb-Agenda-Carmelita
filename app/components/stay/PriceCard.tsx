'use client'

import React from 'react'
import { Card, CardContent, Typography, Box, Divider } from '@mui/material'
import { Person, ChildCare } from '@mui/icons-material'
import { ROOM_PRICES } from '@/app/lib/constants'
import { formatCOP } from '@/app/lib/utils'
import { cn } from '@/app/lib/utils'

interface PriceCardProps {
  className?: string
}

export const PriceCard: React.FC<PriceCardProps> = ({ className }) => {
  return (
    <Card
      className={cn(
        'h-full border-2 border-primary-green/30',
        className
      )}
      sx={{
        backgroundColor: '#F3EFEA',
        borderRadius: 2,
      }}
    >
      <CardContent className="p-6">
        <Typography
          variant="h5"
          component="h3"
          className="font-heading font-bold text-primary-brown mb-6 text-center"
          sx={{
            fontFamily: 'var(--font-montserrat)',
            color: '#8B6F4E',
            fontWeight: 700,
          }}
        >
          Tarifas de Estadía
        </Typography>

        <Box className="space-y-4">
          <Box className="bg-white rounded-lg p-4 border border-primary-green/20">
            <Box className="flex items-center justify-between mb-2">
              <Box className="flex items-center gap-2">
                <Person className="text-primary-green" />
                <Typography
                  variant="body1"
                  className="font-medium text-primary-brown"
                  sx={{
                    fontFamily: 'var(--font-poppins)',
                    color: '#8B6F4E',
                    fontWeight: 500,
                  }}
                >
                  Mayores de 12 años
                </Typography>
              </Box>
              <Typography
                variant="h6"
                className="font-heading font-bold text-primary-green"
                sx={{
                  fontFamily: 'var(--font-montserrat)',
                  color: '#7BAE8C',
                  fontWeight: 700,
                }}
              >
                {formatCOP(ROOM_PRICES.adult)}
              </Typography>
            </Box>
            <Typography
              variant="caption"
              className="text-primary-brown/60"
              sx={{
                fontFamily: 'var(--font-poppins)',
                color: 'rgba(139, 111, 78, 0.6)',
              }}
            >
              Por persona
            </Typography>
          </Box>

          <Divider />

          <Box className="bg-white rounded-lg p-4 border border-primary-green/20">
            <Box className="flex items-center justify-between mb-2">
              <Box className="flex items-center gap-2">
                <ChildCare className="text-primary-green" />
                <Typography
                  variant="body1"
                  className="font-medium text-primary-brown"
                  sx={{
                    fontFamily: 'var(--font-poppins)',
                    color: '#8B6F4E',
                    fontWeight: 500,
                  }}
                >
                  Menores de 12 años
                </Typography>
              </Box>
              <Typography
                variant="h6"
                className="font-heading font-bold text-primary-green"
                sx={{
                  fontFamily: 'var(--font-montserrat)',
                  color: '#7BAE8C',
                  fontWeight: 700,
                }}
              >
                {formatCOP(ROOM_PRICES.child)}
              </Typography>
            </Box>
            <Typography
              variant="caption"
              className="text-primary-brown/60"
              sx={{
                fontFamily: 'var(--font-poppins)',
                color: 'rgba(139, 111, 78, 0.6)',
              }}
            >
              Por persona
            </Typography>
          </Box>
        </Box>

        <Box className="mt-6 p-4 bg-primary-green/10 rounded-lg border border-primary-green/20">
          <Typography
            variant="body2"
            className="text-primary-brown text-center"
            sx={{
              fontFamily: 'var(--font-poppins)',
              color: '#8B6F4E',
            }}
          >
            <strong>Promociones disponibles:</strong> Descuentos por grupos, reservas anticipadas y combos
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}
