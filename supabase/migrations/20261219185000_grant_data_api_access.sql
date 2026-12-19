-- Explicit Data API Schema & Table Grants (opt-in exposure)
grant usage on schema public to anon, authenticated;

grant select on table public.services_catalog to anon, authenticated;
grant select on table public.plans_catalog to anon, authenticated;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.assistance_requests to authenticated;
grant select, insert, update on table public.subscriptions to authenticated;
grant select, insert on table public.payments to authenticated;
