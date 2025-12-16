import * as React from "react"

interface IllustrationProps {
  className?: string
}

export function CalendarIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Calendar base */}
      <rect x="50" y="50" width="300" height="200" rx="8" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2" />
      
      {/* Calendar header */}
      <rect x="50" y="50" width="300" height="40" rx="8" fill="currentColor" fillOpacity="0.2" />
      
      {/* Calendar grid lines */}
      <line x1="50" y1="90" x2="350" y2="90" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
      <line x1="150" y1="50" x2="150" y2="250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
      <line x1="250" y1="50" x2="250" y2="250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
      
      {/* Calendar dates */}
      <circle cx="100" cy="130" r="8" fill="currentColor" fillOpacity="0.6" />
      <circle cx="200" cy="130" r="8" fill="currentColor" fillOpacity="0.6" />
      <circle cx="300" cy="130" r="8" fill="currentColor" fillOpacity="0.6" />
      <circle cx="100" cy="180" r="8" fill="currentColor" fillOpacity="0.6" />
      <circle cx="200" cy="180" r="8" fill="currentColor" fillOpacity="0.6" />
      <circle cx="300" cy="180" r="8" fill="currentColor" fillOpacity="0.6" />
      
      {/* Clock icon */}
      <circle cx="320" cy="70" r="15" fill="currentColor" fillOpacity="0.3" />
      <line x1="320" y1="70" x2="320" y2="62" stroke="currentColor" strokeWidth="2" />
      <line x1="320" y1="70" x2="327" y2="70" stroke="currentColor" strokeWidth="2" />
      
      {/* Checkmark */}
      <path d="M 280 220 L 295 235 L 320 200" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

export function ScheduleIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle */}
      <circle cx="200" cy="150" r="120" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="2" strokeOpacity="0.2" />
      
      {/* Clock */}
      <circle cx="200" cy="150" r="80" fill="none" stroke="currentColor" strokeWidth="3" strokeOpacity="0.4" />
      <line x1="200" y1="150" x2="200" y2="110" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="200" y1="150" x2="230" y2="150" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      
      {/* Calendar pages */}
      <rect x="120" y="80" width="60" height="80" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2" />
      <rect x="220" y="80" width="60" height="80" rx="4" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" />
      
      {/* Checkmarks */}
      <path d="M 140 120 L 155 135 L 170 110" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6" />
      <path d="M 240 120 L 255 135 L 270 110" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6" />
    </svg>
  )
}

