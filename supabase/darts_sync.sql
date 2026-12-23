-- Kopie der Live-Sync-Funktionen (Schema darts_sync) in Supabase, Stand 23.12.2026 (mit der Live-Datenbank abgeglichen).
-- Bzzoiro Darts: max. 100 Abfragen/Tag (UTC). Sparsam: eine Live-Liste pro Lauf, Detail nur bei Spielende, Statistik max. 3 Versuche, harte Grenze 95.

CREATE OR REPLACE FUNCTION darts_sync.apply(p_match bigint, m jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'darts_sync'
AS $function$
declare sw boolean; a1 int; a2 int; b1 int; b2 int; st text; bo int; need int;
        c1 int; c2 int; d1 int; d2 int;
begin
  select swapped into sw from darts_sync.match_map where match_id = p_match;
  st := m->>'status';
  if coalesce(sw, false) then
    a1 := coalesce((m->>'player2_sets')::int, 0); a2 := coalesce((m->>'player1_sets')::int, 0);
    b1 := (m->>'player2_legs')::int;            b2 := (m->>'player1_legs')::int;
  else
    a1 := coalesce((m->>'player1_sets')::int, 0); a2 := coalesce((m->>'player2_sets')::int, 0);
    b1 := (m->>'player1_legs')::int;            b2 := (m->>'player2_legs')::int;
  end if;

  if st = 'live' then
    select live_s1, live_s2, live_l1, live_l2 into c1, c2, d1, d2 from public.matches where id = p_match;
    if a1 + a2 < coalesce(c1,0) + coalesce(c2,0) or a1 < coalesce(c1,0) or a2 < coalesce(c2,0) then
      return;
    end if;
    perform darts_sync.log_set(p_match, a1, a2);
    if a1 + a2 > coalesce(c1,0) + coalesce(c2,0) then
      update public.matches set live_s1 = a1, live_s2 = a2, live_l1 = b1, live_l2 = b2, live_at = now()
       where id = p_match and sets1 is null;
    elsif b1 is not null and b2 is not null and b1 + b2 > coalesce(d1,0) + coalesce(d2,0) then
      update public.matches set live_s1 = a1, live_s2 = a2, live_l1 = b1, live_l2 = b2, live_at = now()
       where id = p_match and sets1 is null;
    elsif c1 is null and c2 is null then
      update public.matches set live_s1 = a1, live_s2 = a2, live_at = now()
       where id = p_match and sets1 is null;
    end if;
  elsif st = 'finished' then
    select best_of into bo from public.matches where id = p_match;
    need := (coalesce(bo, 5) + 1) / 2;
    if greatest(a1, a2) = need and least(a1, a2) < need then
      perform darts_sync.log_set(p_match, a1, a2);
      update public.matches set sets1 = a1, sets2 = a2, live_s1 = a1, live_s2 = a2, live_l1 = null, live_l2 = null, live_at = now()
       where id = p_match and sets1 is null;
    else
      update public.matches set live_s1 = a1, live_s2 = a2, live_l1 = null, live_l2 = null, live_at = now()
       where id = p_match and sets1 is null;
    end if;
    perform darts_sync.store_stats(p_match, m);
    update darts_sync.match_map set finished = true where match_id = p_match;
  end if;
end $function$
;

CREATE OR REPLACE FUNCTION darts_sync.last_word(t text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
AS $function$ select lower(regexp_replace(trim(t), '^.*\s', '')) $function$
;

CREATE OR REPLACE FUNCTION darts_sync.log_set(p_match bigint, a1 integer, a2 integer)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'darts_sync'
AS $function$
declare lg jsonb; lastv jsonb;
begin
  if coalesce(a1,0) + coalesce(a2,0) = 0 then return; end if;
  select coalesce(set_log, '[]'::jsonb) into lg from public.matches where id = p_match;
  lastv := lg->-1;
  if lastv is not null and (lastv->>'s1')::int = a1 and (lastv->>'s2')::int = a2 then return; end if;
  if lastv is not null and ((lastv->>'s1')::int > a1 or (lastv->>'s2')::int > a2) then return; end if;
  update public.matches set set_log = lg || jsonb_build_array(jsonb_build_object('s1', a1, 's2', a2, 'at', now())) where id = p_match;
end $function$
;

CREATE OR REPLACE FUNCTION darts_sync.process()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'darts_sync', 'extensions'
AS $function$
declare q record; m jsonb; md timestamptz; mt record; body jsonb; ids bigint[];
begin
  for q in select rq.*, r.status_code, r.content from darts_sync.requests rq
           join net._http_response r on r.id = rq.id where not rq.processed order by rq.created_at loop
    if q.status_code is distinct from 200 then
      update darts_sync.requests set processed = true, info = 'HTTP ' || coalesce(q.status_code::text,'?') where id = q.id;
      continue;
    end if;
    body := q.content::jsonb;
    ids := '{}';
    if q.kind = 'live' then
      for m in select * from jsonb_array_elements(case when jsonb_typeof(body) = 'array' then body else coalesce(body->'results','[]'::jsonb) end) loop
        continue when coalesce(m->'tournament'->>'name','') not ilike 'PDC World Championship%';
        ids := ids || (m->>'id')::bigint;
        md := (m->>'match_date')::timestamptz;
        if not exists (select 1 from darts_sync.match_map where api_id = (m->>'id')::bigint) then
          mt := null;
          select x.id,
                 (position(darts_sync.last_word(x.player1) in lower(m->'player2'->>'name')) > 0) as sw
            into mt
            from public.matches x
           where x.sets1 is null and x.starts_at between md - interval '4 hours' and md + interval '4 hours'
             and not exists (select 1 from darts_sync.match_map mm where mm.match_id = x.id)
             and ((position(darts_sync.last_word(x.player1) in lower(m->'player1'->>'name')) > 0
                   and position(darts_sync.last_word(x.player2) in lower(m->'player2'->>'name')) > 0)
               or (position(darts_sync.last_word(x.player1) in lower(m->'player2'->>'name')) > 0
                   and position(darts_sync.last_word(x.player2) in lower(m->'player1'->>'name')) > 0))
           limit 1;
          if mt.id is not null then
            insert into darts_sync.match_map(match_id, api_id, swapped) values (mt.id, (m->>'id')::bigint, mt.sw)
            on conflict do nothing;
          end if;
        end if;
        update darts_sync.match_map set gone_at = null where api_id = (m->>'id')::bigint and gone_at is not null;
        perform darts_sync.apply(mm.match_id, m) from darts_sync.match_map mm where mm.api_id = (m->>'id')::bigint;
      end loop;
      -- Spiele, die vorher live waren und jetzt fehlen, sind (wahrscheinlich) beendet -> Detail abfragen
      update darts_sync.match_map mm set gone_at = now()
        from public.matches x
       where x.id = mm.match_id and not mm.finished and mm.gone_at is null and x.sets1 is null
         and x.live_at is not null and not (mm.api_id = any(ids));
    elsif q.kind = 'detail' then
      perform darts_sync.apply(q.match_id, body);
    end if;
    update darts_sync.requests set processed = true,
           info = case when q.kind = 'live' and coalesce(array_length(ids,1),0) = 0 then 'ok:0' else 'ok' end where id = q.id;
  end loop;
  delete from darts_sync.requests where created_at < now() - interval '2 days';
end $function$
;

CREATE OR REPLACE FUNCTION darts_sync.send()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'darts_sync', 'extensions'
AS $function$
declare k text; base text := 'https://sports.bzzoiro.com/darts/api/v2/'; r record; hdr jsonb; used int; active boolean;
begin
  select count(*) into used from darts_sync.requests
   where created_at >= (date_trunc('day', now() at time zone 'UTC') at time zone 'UTC');
  if used >= 95 then return; end if;
  active := exists (select 1 from public.matches mt where mt.sets1 is null
                      and mt.starts_at <= now() + interval '5 minutes' and mt.starts_at > now() - interval '8 hours');
  if not active and not exists (select 1 from darts_sync.match_map mm join public.matches mt on mt.id = mm.match_id
                                 where mt.sets1 is not null and mt.stats is null and mm.tries < 3
                                   and mt.starts_at > now() - interval '30 days') then
    return;
  end if;
  select decrypted_secret into k from vault.decrypted_secrets where name = 'DARTS_API_KEY';
  hdr := jsonb_build_object('Authorization', 'Token ' || k);

  -- 1) Spiel nicht mehr in der Live-Liste -> Detail (Endergebnis)
  for r in select mm.match_id, mm.api_id from darts_sync.match_map mm join public.matches mt on mt.id = mm.match_id
            where not mm.finished and mt.sets1 is null and (mm.gone_at is not null or mt.live_at < now() - interval '30 minutes')
              and (mm.last_req is null or mm.last_req < now() - interval '9 minutes')
            order by mm.gone_at limit 3 loop
    exit when used >= 95;
    insert into darts_sync.requests(id, kind, match_id)
    values (net.http_get(url := base || 'matches/' || r.api_id || '/', headers := hdr), 'detail', r.match_id);
    update darts_sync.match_map set last_req = now() where match_id = r.match_id;
    used := used + 1;
  end loop;

  -- 2) Live-Liste
  if active and used < 92 and (used < 40 or extract(minute from now())::int % 10 < 5)
     and (extract(minute from now())::int % 30 < 5
          or exists (select 1 from public.matches s where s.sets1 is null and s.starts_at between now() - interval '20 minutes' and now() + interval '5 minutes')
          or (select count(*) from (select info from darts_sync.requests where kind = 'live' and processed order by created_at desc limit 3) z where z.info = 'ok:0') < 3) then
    insert into darts_sync.requests(id, kind) values (net.http_get(url := base || 'matches/live/', headers := hdr), 'live');
    used := used + 1;
  end if;

  -- 3) Statistik nach Spielende (kommt bei Bzzoiro oft erst einige Minuten nach dem Ende)
  for r in select mm.match_id, mm.api_id, (mt.starts_at < now() - interval '1 day') as old from darts_sync.match_map mm join public.matches mt on mt.id = mm.match_id
            where mt.sets1 is not null and mt.stats is null and mm.tries < 3
              and (mm.last_req is null or mm.last_req < now() - interval '20 minutes')
              and mt.starts_at > now() - interval '30 days'
            order by (mt.starts_at > now() - interval '1 day') desc, mt.starts_at desc
            limit (case when active then 1 else 2 end) loop
    exit when used >= 90;
    -- ältere Spiele (> 1 Tag) NUR an den spielfreien Tagen 24.–26.12. nachladen (Jonas 21.12.); an Spieltagen nur neue Spiele
    continue when r.old and (now() at time zone 'Europe/Berlin')::date not between date '2026-12-24' and date '2026-12-26';
    insert into darts_sync.requests(id, kind, match_id)
    values (net.http_get(url := base || 'matches/' || r.api_id || '/', headers := hdr), 'detail', r.match_id);
    update darts_sync.match_map set last_req = now(), tries = tries + 1 where match_id = r.match_id;
    used := used + 1;
  end loop;
end $function$
;

CREATE OR REPLACE FUNCTION darts_sync.store_stats(p_match bigint, m jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'darts_sync'
AS $function$
declare sw boolean; s jsonb;
begin
  s := m->'stats';
  if s is null or (s->'player1'->>'average') is null then return; end if;
  select swapped into sw from darts_sync.match_map where match_id = p_match;
  update public.matches set stats = case when coalesce(sw,false)
      then jsonb_build_object('p1', s->'player2', 'p2', s->'player1', 'src', 'bzzoiro', 'at', now())
      else jsonb_build_object('p1', s->'player1', 'p2', s->'player2', 'src', 'bzzoiro', 'at', now()) end
   where id = p_match;
end $function$
;
