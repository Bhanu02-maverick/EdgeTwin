export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const statusTone = (status = '') => {
  const value = status.toLowerCase();
  if (value.includes('critical') || value.includes('high')) return 'critical';
  if (value.includes('warning') || value.includes('medium')) return 'warning';
  if (value.includes('offline')) return 'offline';
  if (value.includes('healthy') || value.includes('low') || value.includes('resolved')) return 'success';
  return 'info';
};

export const percent = (value) => `${Math.round(Number(value) || 0)}%`;

export const compactNumber = (value) =>
  new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value || 0);
