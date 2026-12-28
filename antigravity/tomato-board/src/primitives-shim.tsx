import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { createPortal } from 'react-dom'

export interface MenuEntry {
  id: string
  label: string
  disabled?: boolean
}

export async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to execCommand fallback inside sandboxed iframes.
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.left = '-9999px'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

export function Button({
  variant = 'ghost',
  size = 'md',
  icon,
  className = '',
  children,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline' | 'ghost' | 'toolbar' | 'danger'
  size?: 'sm' | 'md'
  icon?: ReactNode
}) {
  const classes = [
    'ag-btn',
    `ag-btn-${variant}`,
    size === 'sm' ? 'ag-btn-sm' : '',
    className,
  ].filter(Boolean).join(' ')
  return (
    <button type={type} className={classes} {...rest}>
      {icon}
      {children}
    </button>
  )
}

export function Modal({
  open,
  title,
  description,
  closeLabel = '关闭',
  className = '',
  onClose,
  footer,
  children,
}: {
  open: boolean
  title: ReactNode
  description?: ReactNode
  closeLabel?: string
  className?: string
  onClose: () => void
  footer?: ReactNode
  children?: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return createPortal(
    <div
      className="ag-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className={`ag-modal ${className}`.trim()} role="dialog" aria-modal="true">
        <header className="ag-modal-header">
          <div className="ag-modal-title-wrap">
            <h2 className="ag-modal-title">{title}</h2>
            {description ? <p className="ag-modal-desc">{description}</p> : null}
          </div>
          <button type="button" className="ag-modal-close" aria-label={closeLabel} onClick={onClose}>×</button>
        </header>
        <div className="ag-modal-body">{children}</div>
        {footer ? <footer className="ag-modal-footer">{footer}</footer> : null}
      </section>
    </div>,
    document.body,
  )
}

export function Menu({
  open,
  portal = true,
  align = 'start',
  items,
  footer,
  selectedId,
  selectedIds,
  onSelect,
  onClose,
  anchor,
}: {
  open: boolean
  portal?: boolean
  align?: 'start' | 'end'
  items: MenuEntry[]
  footer?: MenuEntry[]
  selectedId?: string | undefined
  selectedIds?: string[]
  onSelect: (id: string) => void
  onClose: () => void
  anchor: ReactNode
}) {
  const anchorRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState<{ top: number; left: number; minWidth: number }>({ top: 0, left: 0, minWidth: 180 })

  useLayoutEffect(() => {
    if (!open || !anchorRef.current) return
    const rect = anchorRef.current.getBoundingClientRect()
    const width = Math.max(190, Math.min(340, rect.width))
    let left = align === 'end' ? rect.right - width : rect.left
    left = Math.max(8, Math.min(window.innerWidth - width - 8, left))
    let top = rect.bottom + 6
    if (top + 260 > window.innerHeight && rect.top > 260) {
      top = Math.max(8, rect.top - 260)
    }
    setCoords({ top, left, minWidth: width })
  }, [open, align])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (anchorRef.current?.contains(target)) return
      if (menuRef.current?.contains(target)) return
      onClose()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [open, onClose])

  const selectedSet = selectedIds ? new Set(selectedIds) : null
  const isItemSelected = (id: string) => selectedSet ? selectedSet.has(id) : selectedId === id

  const content = open ? (
    <div
      ref={menuRef}
      role="menu"
      className="ag-menu-popover"
      style={{ top: coords.top, left: coords.left, minWidth: coords.minWidth }}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="menuitem"
          disabled={item.disabled}
          data-selected={isItemSelected(item.id) ? 'true' : undefined}
          className="ag-menu-item"
          onClick={() => onSelect(item.id)}
        >
          <span>{item.label}</span>
          {isItemSelected(item.id) ? <span aria-hidden="true">✓</span> : null}
        </button>
      ))}
      {footer && footer.length > 0 ? (
        <>
          <div className="ag-menu-sep" />
          {footer.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              className="ag-menu-item"
              onClick={() => onSelect(item.id)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </>
      ) : null}
    </div>
  ) : null

  return (
    <div ref={anchorRef} className="ag-menu-anchor">
      {anchor}
      {open ? (portal ? createPortal(content, document.body) : content) : null}
    </div>
  )
}

export function Toast({
  text,
  holdMs = 2000,
  onDone,
}: {
  text: string
  anchor?: HTMLElement | null
  holdMs?: number
  onDone?: () => void
}) {
  const doneRef = useRef(onDone)
  doneRef.current = onDone
  useEffect(() => {
    const timer = window.setTimeout(() => doneRef.current?.(), holdMs)
    return () => window.clearTimeout(timer)
  }, [text, holdMs])
  return createPortal(<div className="ag-toast" role="status">{text}</div>, document.body)
}
