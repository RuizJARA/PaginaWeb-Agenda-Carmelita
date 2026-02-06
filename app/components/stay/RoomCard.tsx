'use client'

import React from 'react'
import { Card, CardContent, Typography, Box, Chip } from '@mui/material'
import { Bed, People } from '@mui/icons-material'
import { ROOMS } from '@/app/lib/constants'

type Room = (typeof ROOMS)[number]
import { cn } from '@/app/lib/utils'

interface RoomCardProps {
  room: Room
  className?: string
  showPromo?: boolean
  promoText?: string
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  className,
  showPromo = false,
  promoText,
}) => {
  return (
    <Card
      className={cn(
        'h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2',
        'border border-primary-blue/20 overflow-hidden',
        className
      )}
      sx={{
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: 200,
          backgroundImage: 'url(https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {showPromo && promoText && (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
            }}
          >
            <Chip
              label={promoText}
              color="error"
              size="small"
              sx={{
                fontWeight: 600,
                backgroundColor: '#dc2626',
                color: 'white',
              }}
            />
          </Box>
        )}
      </Box>
      
      <CardContent className="p-6">
        <Typography
          variant="h5"
          component="h3"
          className="font-heading font-semibold text-primary-brown mb-2"
          sx={{
            fontFamily: 'var(--font-montserrat)',
            color: '#8B6F4E',
            fontWeight: 600,
          }}
        >
          {room.name}
        </Typography>
        
        <Typography
          variant="body2"
          className="text-primary-brown/70 mb-4"
          sx={{
            fontFamily: 'var(--font-poppins)',
            color: 'rgba(139, 111, 78, 0.7)',
          }}
        >
          {room.description}
        </Typography>

        <Box className="flex items-center gap-4 mb-4">
          <Box className="flex items-center gap-2">
            <People className="text-primary-green text-lg" />
            <Typography
              variant="body2"
              className="text-primary-brown"
              sx={{
                fontFamily: 'var(--font-poppins)',
                color: '#8B6F4E',
              }}
            >
              {room.capacity} personas
            </Typography>
          </Box>
          <Box className="flex items-center gap-2">
            <Bed className="text-primary-green text-lg" />
            <Typography
              variant="body2"
              className="text-primary-brown"
              sx={{
                fontFamily: 'var(--font-poppins)',
                color: '#8B6F4E',
              }}
            >
              Amueblada
            </Typography>
          </Box>
        </Box>

        <Box className="border-t border-primary-beige pt-4">
          <Typography
            variant="body2"
            className="font-medium text-primary-brown mb-2"
            sx={{
              fontFamily: 'var(--font-poppins)',
              color: '#8B6F4E',
              fontWeight: 500,
            }}
          >
            Características:
          </Typography>
          <Box className="flex flex-wrap gap-2">
            {room.features.map((feature, index) => (
              <Chip
                key={index}
                label={feature}
                size="small"
                sx={{
                  backgroundColor: 'rgba(123, 174, 140, 0.1)',
                  color: '#7BAE8C',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-poppins)',
                }}
              />
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}
