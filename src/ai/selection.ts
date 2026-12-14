import type { Board } from '../data'

export function recommendations(board: Board) {
  const { rows } = board
  const choices = [
    { by: 'default', rows },
    { by: 'available', rows: [...rows].sort((a,b) => b.row.availability_bps! - a.row.availability_bps!) },
    { by: 'stable', rows: rows.filter(r => r.row.stability_bps !== null)
      .sort((a,b) => b.row.stability_bps! - a.row.stability_bps!) },
    { by: 'fast', rows: rows.filter(r => r.row.latency_p95_ms !== null)
      .sort((a,b) => a.row.latency_p95_ms! - b.row.latency_p95_ms!) },
    ...[...new Set(rows.flatMap(r => r.price ? [r.price.currency] : []))].map(currency => ({
      by: 'budget' as const, currency,
      rows: rows.filter(r => r.price?.currency === currency).sort((a,b) => a.cost! - b.cost!),
    })),
  ] as const
  return choices.filter(c => c.rows.length).map(c => ({
    by: c.by, currency: 'currency' in c ? c.currency : '', rows: c.rows.slice(0, 3),
  }))
}
