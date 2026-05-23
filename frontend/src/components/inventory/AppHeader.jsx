import React from 'react';
import { RefreshCcw } from 'lucide-react';

export function AppHeader({ loading, onRefresh }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">API REST Spring Boot</p>
        <h1>Gestion de Inventario</h1>
      </div>
      <button className="icon-button" onClick={onRefresh} disabled={loading} title="Actualizar datos">
        <RefreshCcw size={18} />
        Actualizar
      </button>
    </header>
  );
}
