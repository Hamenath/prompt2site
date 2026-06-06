"use client"

import type React from "react"

interface ShinyButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  type?: "button" | "submit" | "reset"
  disabled?: boolean
}

export function ShinyButton({ children, onClick, className = "", type = "button", disabled = false }: ShinyButtonProps) {
  return (
    <button 
      type={type} 
      className={`shiny-cta ${className} disabled:opacity-50 disabled:pointer-events-none`} 
      onClick={onClick}
      disabled={disabled}
    >
      <span>{children}</span>
    </button>
  )
}
