import React from 'react';

export function MetricCard({ icon: Icon, label, value, tone = '' }) {
  return (
    <article className={`metric-card ${tone}`}>
      <Icon size={22} />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}
