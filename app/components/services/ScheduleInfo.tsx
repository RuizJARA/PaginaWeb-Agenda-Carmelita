'use client'

import React from 'react'
import { Schedule, AccessTime } from '@mui/icons-material'
import { SERVICE_HOURS, SERVICE_PRICE } from '@/app/lib/constants'
import { formatCOP } from '@/app/lib/utils'

export const ScheduleInfo: React.FC = () => {
  return (
    <div className="bg-primary-white rounded-lg shadow-lg p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <Schedule className="text-primary-green text-3xl" />
        <h3 className="font-heading text-2xl font-bold text-primary-brown">
          Horarios de Atención
        </h3>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between py-3 border-b border-primary-beige">
          <div className="flex items-center gap-3">
            <AccessTime className="text-primary-green" />
            <span className="font-medium text-primary-brown">
              {SERVICE_HOURS.weekdays.days}
            </span>
          </div>
          <span className="text-primary-brown">
            {SERVICE_HOURS.weekdays.open} - {SERVICE_HOURS.weekdays.close}
          </span>
        </div>

        <div className="flex items-center justify-between py-3 border-b border-primary-beige">
          <div className="flex items-center gap-3">
            <AccessTime className="text-primary-green" />
            <span className="font-medium text-primary-brown">
              {SERVICE_HOURS.sunday.days}
            </span>
          </div>
          <span className="text-primary-brown">
            {SERVICE_HOURS.sunday.open} - {SERVICE_HOURS.sunday.close}
          </span>
        </div>
      </div>

      <div className="bg-primary-green/10 rounded-lg p-4 border-2 border-primary-green/30">
        <div className="flex items-center justify-between">
          <span className="font-heading text-lg font-semibold text-primary-brown">
            Precio por hora:
          </span>
          <span className="font-heading text-2xl font-bold text-primary-green">
            {formatCOP(SERVICE_PRICE.perHour)}
          </span>
        </div>
      </div>
    </div>
  )
}
