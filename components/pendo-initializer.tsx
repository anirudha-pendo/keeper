'use client'

import { useEffect, useRef } from 'react'
import { buildId } from '@/lib/pendo-build'

export function PendoInitializer() {
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current && typeof pendo !== 'undefined') {
      pendo.initialize({
        buildId,
        visitor: {
          id: '',
        },
      })
      initialized.current = true
    }
  }, [])

  return null
}
