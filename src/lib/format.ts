const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts });

export const fullDate = (d: Date) => fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(d);
export const shortDate = (d: Date) => fmt({ day: '2-digit', month: 'short', year: 'numeric' }).format(d);
export const monthYear = (d: Date) => fmt({ month: 'short', year: 'numeric' }).format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export const dotDate = (d: Date) => fmt({ day: '2-digit', month: '2-digit', year: '2-digit' }).format(d).replace(/\//g, '.');

/** Prefix internal paths with the configured base (no-op for a user site). */
export const url = (path: string) => {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};

export const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) => b.data.date.valueOf() - a.data.date.valueOf();

/** Two-digit section index used across the site: 01 … 08. */
export const idx = (n: number) => String(n).padStart(2, '0');
