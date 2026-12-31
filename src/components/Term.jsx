import { useEffect, useRef, useState } from 'react'
import { Tooltip } from 'antd'

//A word with an explanation on hover, tap or keyboard focus
//A tap already counts as hover and focus, adding click would close it again
const Term = ({ children, meaning, className = 'blog-term', label }) => {
  const [open, setOpen] = useState(false)
  const termRef = useRef(null)

  //Touch screens never "leave" the word, so tapping elsewhere closes it
  useEffect(() => {
    if (!open) return

    const handlePointerDown = (e) => {
      if (!termRef.current.contains(e.target)) setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  return (
    <Tooltip
      title={meaning}
      trigger={['hover', 'focus']}
      color='#334155'
      open={open}
      onOpenChange={setOpen}
    >
      <button
        ref={termRef}
        type='button'
        className={className}
        aria-label={label}
      >
        {children}
      </button>
    </Tooltip>
  )
}

export default Term
