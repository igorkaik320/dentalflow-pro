CREATE TABLE public.cash_opening_overrides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES public.clinics(id) ON DELETE CASCADE,
  bank_account_id UUID NOT NULL REFERENCES public.bank_accounts(id) ON DELETE CASCADE,
  effective_month DATE NOT NULL,
  opening_balance NUMERIC(14,2) NOT NULL,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT cash_opening_overrides_month_start CHECK (effective_month = date_trunc('month', effective_month)::date),
  CONSTRAINT cash_opening_overrides_account_month_unique UNIQUE (bank_account_id, effective_month)
);

GRANT SELECT ON public.cash_opening_overrides TO authenticated;
GRANT ALL ON public.cash_opening_overrides TO service_role;

ALTER TABLE public.cash_opening_overrides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can read cash opening overrides"
ON public.cash_opening_overrides
FOR SELECT
TO authenticated
USING (public.is_clinic_member(clinic_id));

CREATE INDEX idx_cash_opening_overrides_clinic_account_month
ON public.cash_opening_overrides(clinic_id, bank_account_id, effective_month DESC);