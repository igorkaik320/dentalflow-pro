type CashEntry = { date: string; type: "income" | "expense"; amount: number };
type CashAccount = { initial_date: string; initial_balance: number };
export type CashOpeningOverride = { effective_month: string; opening_balance: number };

const signed = (entry: CashEntry) => entry.type === "income" ? entry.amount : -entry.amount;

export function cashMonthBounds(month: string) {
  const [year, number] = month.split("-").map(Number);
  const lastDay = new Date(year, number, 0).getDate();
  return { start: `${month}-01`, end: `${month}-${String(lastDay).padStart(2, "0")}` };
}

export function cashOpeningBasis(account: CashAccount, overrides: CashOpeningOverride[] = [], before?: string) {
  const override = overrides
    .filter(item => !before || item.effective_month <= before)
    .sort((a, b) => a.effective_month.localeCompare(b.effective_month))
    .at(-1);
  return override
    ? { date: override.effective_month, balance: Number(override.opening_balance) }
    : { date: account.initial_date, balance: Number(account.initial_balance || 0) };
}

export function cashBalanceBefore<T extends CashEntry>(entries: T[], account: CashAccount | undefined, date: string, overrides: CashOpeningOverride[] = []) {
  if (!account) return 0;
  const basis = cashOpeningBasis(account, overrides, date);
  return basis.balance + entries
    .filter(entry => entry.date >= account.initial_date && entry.date >= basis.date && entry.date < date)
    .reduce((sum, entry) => sum + signed(entry), 0);
}

export function cashBalanceThrough<T extends CashEntry>(entries: T[], account: CashAccount | undefined, date: string, overrides: CashOpeningOverride[] = []) {
  if (!account) return 0;
  return cashBalanceBefore(entries, account, date, overrides) + entries
    .filter(entry => entry.date === date)
    .reduce((sum, entry) => sum + signed(entry), 0);
}

export function cashMonthSummary<T extends CashEntry>(
  entries: T[],
  account: CashAccount | undefined,
  month: string,
  overrides: CashOpeningOverride[] = [],
  asOfDate = new Date().toISOString().slice(0, 10),
) {
  const { start, end } = cashMonthBounds(month);
  const valid = account ? entries.filter(entry => entry.date >= account.initial_date) : [];
  const initial = Number(account?.initial_balance || 0);
  const hasOverride = account ? cashOpeningBasis(account, overrides, start).date !== account.initial_date : false;
  const previous = account && account.initial_date > end && !hasOverride ? 0 : cashBalanceBefore(valid, account, start, overrides);
  const rows = valid.filter(entry => entry.date >= start && entry.date <= end);
  const income = rows.filter(entry => entry.type === "income").reduce((sum, entry) => sum + entry.amount, 0);
  const expense = rows.filter(entry => entry.type === "expense").reduce((sum, entry) => sum + entry.amount, 0);
  const ledgerBasis = account ? cashOpeningBasis(account, overrides, asOfDate) : { date: "", balance: initial };
  const ledgerBalance = account
    ? ledgerBasis.balance + valid.filter(entry => entry.date >= ledgerBasis.date).reduce((sum, entry) => sum + signed(entry), 0)
    : 0;
  return { previous, income, expense, balance: previous + income - expense, rows, ledgerBalance };
}
