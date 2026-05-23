import React from 'react';

export function TextField({ label, name, value, onChange, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        name={name}
        value={value}
        onChange={(event) => onChange((current) => ({ ...current, [name]: event.target.value }))}
        required
        {...props}
      />
    </label>
  );
}
