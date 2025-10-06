import {IEarnings, IItem, ITaxOverview} from '../models';

export function computeEarnings(item: IItem): IEarnings {
  const totals = item.tasks.reduce((a, t) => {
    const v = t.qty * t.rate
    if (t.type === 10) a.totalDeductions += v
    else a.totalEarnings += v
    return a
  }, {totalEarnings: 0, totalDeductions: 0})
  const netTotal = totals.totalEarnings - totals.totalDeductions
  return {...totals, netTotal}
}

export function computeTax(earnings: IEarnings, uifRatePct: number, payeRatePct: number): ITaxOverview {
  const uif = Math.round(earnings.netTotal * (uifRatePct / 100))
  const paye = Math.round(earnings.netTotal * (payeRatePct / 100))
  const total = uif + paye
  return {uif, paye, total}
}
