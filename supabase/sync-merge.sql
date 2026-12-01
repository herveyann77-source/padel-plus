-- n°720 : sauvegarde légère. Padel+ n'envoie que les parties modifiées (S, ARCH, DB, JA) ;
-- elles sont fusionnées dans padel_sync.data. Même règle de version (rev) qu'avant : si le cloud
-- a changé ailleurs, rien n'est écrit (liste vide) et Padel+ signale le conflit comme avant.
create or replace function public.padel_sync_merge(p_patch jsonb, p_rev integer, p_ts timestamptz)
returns setof integer
language sql
security invoker
set search_path = public
as $$
  update public.padel_sync
     set data = data || p_patch, rev = p_rev + 1, updated_at = p_ts
   where user_id = auth.uid() and rev = p_rev
  returning rev;
$$;
revoke all on function public.padel_sync_merge(jsonb, integer, timestamptz) from public, anon;
grant execute on function public.padel_sync_merge(jsonb, integer, timestamptz) to authenticated;
