import React from 'react'
import { Icon } from '../lib/icons.jsx'

export default function Field({
  id,
  value,
  onChange,
  placeholder,
  label,
  autoFocus = false,
  inputRef,
}) {
  return (
    <div className="field">
      <label className="sr" htmlFor={id}>
        {label}
      </label>
      <Icon name="search" size={18} />
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        autoFocus={autoFocus}
      />
      <button
        className="clear"
        type="button"
        onClick={() => {
          onChange('')
          if (inputRef?.current) inputRef.current.focus()
        }}
        aria-label="Clear search"
        hidden={!value}
      >
        <Icon name="x" size={16} />
      </button>
    </div>
  )
}