import React from 'react';
import { AlertTriangle, Boxes, ClipboardList, TrendingUp } from 'lucide-react';

import { formatCurrency } from '../../utils/formatters';
import { MetricCard } from './MetricCard';

export function MetricsGrid({ metrics }) {
  return (
    <section className="metric-grid" aria-label="Resumen del inventario">
      <MetricCard icon={Boxes} label="Productos" value={metrics.totalProducts} />
      <MetricCard icon={ClipboardList} label="Unidades" value={metrics.totalStock} />
      <MetricCard
        icon={AlertTriangle}
        label="Bajo stock"
        value={metrics.lowStock}
        tone={metrics.lowStock ? 'warn' : ''}
      />
      <MetricCard icon={TrendingUp} label="Valor inventario" value={formatCurrency(metrics.inventoryValue)} />
    </section>
  );
}
