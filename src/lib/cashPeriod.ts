type CashEntry = { date: string; type: "income" | "expense"; amount: number };
type CashAccount = { initial_date: string; initial_balance: number };

export function cashMonthBounds(month: string) {
  const [year, number] = month.split("-").map(Number);
  const lastDay = new Date(year, number, 0).getDate();
  return { start: `${month}-01`, end: `${month}-${String(lastDay).padStart(2, "0")}` };
}

export function cashMonthSummary<T extends CashEntry>(entries: T[], account: CashAccount | undefined, month: string) {
  const { start, end } = cashMonthBounds(month);
  const valid = account ? entries.filter(e => e.date >= account.initial_date) : [];
  const signed = (e: CashEntry) => e.type === "income" ? e.amount : -e.amount;
  const initial = Number(account?.initial_balance || 0);
  const previous = account && account.initial_date > end ? 0 : initial + valid.filter(e => e.date < start).reduce((sum, e) => sum + signed(e), 0);
  const rows = valid.filter(e => e.date >= start && e.date <= end);
  const income = rows.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0);
  const expense = rows.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0);
  return { previous, income, expense, balance: previous + income - expense, rows, ledgerBalance: initial + valid.reduce((sum, e) => sum + signed(e), 0) };
}