import React from 'react';

export function SelectField({ label, name, value, onChange, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select
        name={name}
        value={value}
        onChange={(event) => onChange((current) => ({ ...current, [name]: event.target.value }))}
        required
      >
        {children}
      </select>
    </label>
  );
}
