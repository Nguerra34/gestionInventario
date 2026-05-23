import React from 'react';

export function MovementList({ movements }) {
  return (
    <div className="movement-list">
      {movements.length === 0 && <p className="empty-state">Sin movimientos para el producto seleccionado.</p>}
      {movements.slice(0, 5).map((movement) => (
        <div className="movement-item" key={movement.id ?? `${movement.createdAt}-${movement.quantity}`}>
          <span className={`movement-type ${movement.type.toLowerCase()}`}>{movement.type}</span>
          <div>
            <strong>{movement.quantity} unidades</strong>
            <p>{movement.reason}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
