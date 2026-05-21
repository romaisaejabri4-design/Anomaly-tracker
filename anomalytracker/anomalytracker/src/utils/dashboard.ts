// helpers Dashboard
export const toStartOfDay = d => { const x = new Date(d); x.setHours(0,0,0,0); return x; };

export const withinLastNDays = (date, n) => {
  if (!date) return false;
  const d = new Date(date);
  const now = new Date();
  const from = new Date();
  from.setDate(now.getDate() - (Number(n) || 30) + 1); // inclure aujourd'hui
  return d >= toStartOfDay(from) && d <= now;
};

export const countBy = (arr, fn) => arr.reduce((acc, x) => {
  const k = fn(x);
  acc[k] = (acc[k] || 0) + 1;
  return acc;
}, {});

export const rangeDaysLabels = (n) => {
  const labels = [];
  const today = toStartOfDay(new Date());
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    labels.push(d);
  }
  return labels;
};

export const formatFR = (d) => d.toLocaleDateString('fr-FR', { day:'2-digit', month:'2-digit' });
