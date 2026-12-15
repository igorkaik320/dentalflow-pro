import { describe, expect, it } from "vitest";
import { cashBalanceBefore, cashBalanceThrough, cashMonthBounds, cashMonthSummary } from "@/lib/cashPeriod";

const account = { initial_date: "2026-10-01", initial_balance: 100 };
const entries = [
  { date: "2026-11-01", type: "income" as const, amount: 1000 },
  { date: "2026-11-30", type: "expense" as const, amount: 300 },
  { date: "2026-12-01", type: "income" as const, amount: 200 },
  { date: "2026-12-09", type: "expense" as const, amount: 50 },
];

describe("Caixa mensal", () => {
  it("carrega o que sobrou de novembro como saldo anterior de dezembro", () => {
    expect(cashMonthSummary(entries, account, "2026-12").previous).toBe(800);
  });
  it("zera entradas e saídas ao virar o mês sem perder o saldo", () => {
    const summary = cashMonthSummary(entries.slice(0, 2), account, "2026-12");
    expect([summary.income, summary.expense, summary.balance]).toEqual([0, 0, 800]);
  });
  it("soma apenas entradas e saídas de dezembro ao saldo anterior", () => {
    const summary = cashMonthSummary(entries, account, "2026-12");
    expect([summary.income, summary.expense, summary.balance]).toEqual([200, 50, 950]);
    expect(summary.rows.map(e => e.date)).toEqual(["2026-12-01", "2026-12-09"]);
  });
  it("permite consultar novembro sem incluir movimentos de dezembro", () => {
    const summary = cashMonthSummary(entries, account, "2026-11");
    expect([summary.previous, summary.income, summary.expense, summary.balance]).toEqual([100, 1000, 300, 800]);
  });
  it("não altera o saldo de abertura e fechamento do caixa ao consultar outro mês", () => {
    expect(cashMonthSummary(entries, account, "2026-11").ledgerBalance).toBe(950);
  });
  it("ignora movimentos anteriores à data inicial da conta", () => {
    expect(cashMonthSummary([{ date: "2026-09-30", type: "income", amount: 500 }, ...entries], account, "2026-12").previous).toBe(800);
  });
  it("não exibe saldo da conta antes do mês de sua criação", () => {
    expect(cashMonthSummary(entries, account, "2026-09").balance).toBe(0);
  });
  it("calcula o último dia inclusive na virada de ano e no ano bissexto", () => {
    expect(cashMonthBounds("2026-12")).toEqual({ start: "2026-12-01", end: "2026-12-31" });
    expect(cashMonthBounds("2028-02").end).toBe("2028-02-29");
  });
});

describe("Abertura interna corrigida do Caixa", () => {
  const realAccount = { initial_date: "2026-10-13", initial_balance: 0 };
  const realEntries = [
    { date: "2026-11-30", type: "income" as const, amount: 1191.70 },
    { date: "2026-12-10", type: "income" as const, amount: 100 },
    { date: "2026-12-11", type: "expense" as const, amount: 863.82 },
  ];
  const overrides = [{ effective_month: "2026-12-01", opening_balance: 372.83 }];

  it("abre dezembro de 2026 com exatamente R$ 372,83 sem criar movimento visível", () => {
    const summary = cashMonthSummary(realEntries, realAccount, "2026-12", overrides, "2026-12-15");
    expect(summary.previous).toBeCloseTo(372.83, 2);
    expect(summary.rows).toHaveLength(2);
  });
  it("mantém novembro calculado pelos lançamentos originais", () => {
    const summary = cashMonthSummary(realEntries, realAccount, "2026-11", overrides, "2026-12-15");
    expect(summary.previous).toBe(0);
    expect(summary.balance).toBeCloseTo(1191.70, 2);
  });
  it("carrega a correção para janeiro e soma somente os movimentos posteriores à nova abertura", () => {
    const summary = cashMonthSummary(realEntries, realAccount, "2027-01", overrides, "2026-12-15");
    expect(summary.previous).toBeCloseTo(-390.99, 2);
    expect(summary.ledgerBalance).toBeCloseTo(-390.99, 2);
  });
  it("usa a mesma base corrigida no saldo anterior de um extrato", () => {
    expect(cashBalanceBefore(realEntries, realAccount, "2027-01-01", overrides)).toBeCloseTo(-390.99, 2);
    expect(cashBalanceBefore(realEntries, realAccount, "2026-12-01", overrides)).toBeCloseTo(372.83, 2);
  });
  it("não antecipa a abertura de dezembro em um extrato encerrado em novembro", () => {
    expect(cashBalanceThrough(realEntries, realAccount, "2026-11-30", overrides)).toBeCloseTo(1191.70, 2);
  });
  it("inclui os movimentos do próprio dia no saldo final corrigido do extrato", () => {
    expect(cashBalanceThrough(realEntries, realAccount, "2026-12-11", overrides)).toBeCloseTo(-390.99, 2);
  });
});
