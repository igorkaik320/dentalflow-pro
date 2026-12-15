# Architecture rules

- Temporary read-only mode is controlled by the single switch in databaseMaintenance; install its transport and action guards before client initialization, preserve authentication/reads and block mutations, RPC writes, functions and uploads without changing database policies or data, so reactivation is reversible.

- PagBank imports use a local deterministic PDF/spreadsheet parser and an authenticated atomic database function with clinic-wide transaction deduplication; receipt dates are resolved before preview and submission, preserving explicit file dates and using the selected fallback; unresolved receipts stay open and card installments are metadata, not duplicated titles.
- Receivables preserve gross and settlement components; ledger balances use net while DRE allocates gross revenue and machine fees separately without creating mirrored cash movements.

- Clinical attachment UPDATE and DELETE policies bind both existing and resulting objects to the authenticated uploader via owner_id; this prevents cross-user replacement and deletion without changing read/upload behavior.

- Login branding and the browser favicon share the same image asset; keep authentication workflows and clinic-specific navigation branding independent of presentation.

- Commission previews and payable generation use authenticated database functions; calculate sales and confirmed executions separately, snapshot the calculation, and atomically deduplicate by clinic/company/collaborator/month. Receivables store procedure identity, quantity, sale date and confirmed execution date instead of inferring execution from payment or installments.

- Registration codes are database-assigned, immutable and clinic-scoped through atomic counters; selectors must use stored codes rather than list positions or UUID fragments to keep numbers stable under sorting and concurrent creation.

- Financial sections use explicit guarded URLs backed by the shared FinancialPage; preserve existing financial permissions and data workflows.
- AuditPage is read-only and administrator-only; database policies enforce access and triggers own event creation.
- Removing a module from navigation must remove its route and overview widgets while preserving historical records.
- Clinic branding in navigation comes from ClinicContext without rendering a logo image.
- Companies are clinic-scoped; accounts and procedures are company-owned while clients, creditors and categories remain shared, so financial selectors must respect company ownership.
- Installment views live as a "Parcelas" toggle inside Contas a Pagar/Receber; receivable installments are derived from count + monthly due dates, not stored.

- CashControl owns account-scoped ledger and sessions; balances derive from initial balance plus manual movements and linked settlements, never mirrored duplicates or clinic-wide totals.
- CashControl uses a pure monthly ledger summary for carry-forward, totals and rows; session opening/closing always uses the full account ledger balance so historical consultation cannot change operational balances.
- Internal cash opening corrections use cash_opening_overrides through cashPeriod in both CashControl and AccountStatement, preserving earlier months and adding no visible movement so the corrected balance carries forward consistently.

- Cash movements reference shared creditors and typed financial categories by ID with name snapshots; database validation enforces clinic ownership and income/expense category compatibility.

- Presentation follows the reference through shared layout, form primitives and EntitySearchInput; retain local routes, permissions and database workflows instead of importing reference business logic.
- Registration menu links use the existing guarded registrations route with a tab query parameter, so navigation and the selected registration tab remain synchronized.
- Payable entry notices read clinic-scoped unpaid installments under existing financial access; date groups use São Paulo days, daily dismissal is user/clinic-scoped, and query parameters apply the same date/status filters in FinancialPage.
