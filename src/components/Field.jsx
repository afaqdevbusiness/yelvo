import React from 'react'
import { Icon } from '../lib/icons.jsx'

export default function Field({ id, value, onChange, placeholder, label }) {
  return (
    <div className="field">
      <label className="sr" htmlFor={id}>
        {label}
      </label>
      <Icon name="search" size={18} />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
      />
      <button
        className="clear"
        type="button"
        onClick={() => onChange('')}
        aria-label="Clear search"
        hidden={!value}
      >
        <Icon name="x" size={16} />
      </button>
    </div>
  )
}