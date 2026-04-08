'use client'

import { useEffect } from 'react'

export default function Notification({ message, type = 'success', onClose }) {
  // Auto close setelah 3 detik
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const styles = {
    success: 'bg-green-50 border-green-400 text-green-800',
    error:   'bg-red-50 border-red-400 text-red-800',
  }

  const icons = {
    success: '✓',
    error:   '✕',
  }

  return (
    <div
      className={`fixed top-20 right-4 z-50 flex items-start gap-3 px-4 py-3 border rounded-lg shadow-lg max-w-sm w-full ${styles[type]}`}
    >
      <span className="font-bold text-base leading-none mt-0.5">{icons[type]}</span>
      <p className="text-sm font-medium flex-1">{message}</p>
      <button
        onClick={onClose}
        className="text-lg leading-none opacity-50 hover:opacity-100 transition-opacity ml-2"
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  )
}