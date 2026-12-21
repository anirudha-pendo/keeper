'use client'

import { useState, useEffect } from 'react'
import { trackEvent } from '@/lib/pendo-track'

const USERNAME_KEY = 'keeper-username'

export function useUsername() {
  const [username, setUsernameState] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(USERNAME_KEY)
    // localStorage is only available after mount, so the stored value is read here
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUsernameState(stored)
    setIsLoading(false)
  }, [])

  const setUsername = (value: string) => {
    localStorage.setItem(USERNAME_KEY, value)
    setUsernameState(value)
  }

  const clearUsername = () => {
    // Fire before the username is cleared so the event is tied to the visitor
    if (localStorage.getItem(USERNAME_KEY)) {
      trackEvent('Signed out')
    }
    localStorage.removeItem(USERNAME_KEY)
    setUsernameState(null)
  }

  return {
    username,
    setUsername,
    clearUsername,
    isLoading,
  }
}
