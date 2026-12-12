\set ON_ERROR_STOP on
DO $$ BEGIN IF current_database()<>'idle_hands_test' THEN RAISE EXCEPTION 'disposable only';END IF; END $$;
BEGIN;
\i supabase/migrations/20261212040000_holiday_post.sql
CREATE OR REPLACE FUNCTION office_private.project_now() RETURNS timestamptz LANGUAGE sql STABLE SET search_path='' AS $$ SELECT current_setting('test.winter')::timestamptz $$;
UPDATE public.players SET signed_at=now();
DO $$
DECLARE a uuid:='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'; b uuid:='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'; x jsonb; k text; n int; cfg office_private.projects; i int; person uuid; cat text;
BEGIN
 IF has_function_privilege('anon','public.office_post(text,text,integer,uuid)','EXECUTE') OR has_table_privilege('authenticated','office_private.winter_post','SELECT') THEN RAISE EXCEPTION 'exposed';END IF;
 PERFORM set_config('request.jwt.claim.sub',a::text,true);
 PERFORM set_config('test.winter','2026-12-12 00:01Z',true);
 x:=public.office_post(); k:=x->>'period'; n:=(x->>'puzzle')::int;
 IF x->>'episode'<>'0' THEN RAISE EXCEPTION 'start'; END IF;
 x:=public.office_post('solve',k,(n+1)%12);
 IF x->>'done'<>'false' THEN RAISE EXCEPTION 'wrong'; END IF;
 PERFORM public.office_post('solve',k,n); PERFORM public.office_post('solve',k,n);
 PERFORM public.office_post('vote',k,2); PERFORM public.office_post('vote',k,1);
 PERFORM public.office_post('cheer',k,NULL,b);PERFORM public.office_post('cheer',k,NULL,b);
 PERFORM public.office_post('pass',k);x:=public.office_post('pass',k);
 IF x->>'pass'<>'waiting' OR x#>>'{cards,0}'<>'1' OR x#>'{votes,0}'<>'[0,1,0]'::jsonb THEN RAISE EXCEPTION 'duplicate %',x;END IF;
 PERFORM set_config('request.jwt.claim.sub',b::text,true);
 PERFORM public.office_post('solve',k,n);x:=public.office_post('pass',k);
 IF x->>'cheers'<>'1' OR x->>'pass'<>'delivered' THEN RAISE EXCEPTION 'relay %',x; END IF;
 PERFORM set_config('test.winter','2026-12-16 08:00Z',true);
 x:=public.office_post();PERFORM public.office_post('quiz',x->>'period',11);
 x:=public.office_post('quiz',x->>'period',0);
 IF x#>>'{rounds,0,score}' IS DISTINCT FROM '3' THEN RAISE EXCEPTION 'quiz retry %',x;END IF;
 PERFORM set_config('test.winter','2026-12-19 00:01Z',true);
 BEGIN PERFORM public.office_post('vote',k,0); RAISE EXCEPTION 'stale accepted'; EXCEPTION WHEN raise_exception THEN IF SQLERRM NOT LIKE 'The day changed%' THEN RAISE; END IF; END;
 DELETE FROM office_private.projects WHERE week=public.week_key(office_private.project_now());
 cfg:=office_private.ensure_project();
 IF (cfg.goal,cfg.minimum_contributors,cfg.minimum_days,cfg.stretch_goal,cfg.stretch_contributors,cfg.stretch_days)<>(15,2,4,36,3,4) THEN RAISE EXCEPTION 'thresholds'; END IF;
 DELETE FROM office_private.daily_activity WHERE week=cfg.week;
 DELETE FROM office_private.project_completions WHERE week=cfg.week;
 FOR i IN 0..3 LOOP
  PERFORM set_config('test.winter',('2026-12-19 00:01Z'::timestamptz+make_interval(days=>i))::text,true);
  FOREACH person IN ARRAY ARRAY[a,b] LOOP FOREACH cat IN ARRAY cfg.categories LOOP PERFORM office_private.project_credit(person,cat); END LOOP;END LOOP;
  IF EXISTS(SELECT FROM office_private.project_completions WHERE week=cfg.week)<>(i=3) THEN RAISE EXCEPTION 'date gate';END IF;
 END LOOP;
 PERFORM set_config('test.winter','2027-01-09 00:00Z',true);
 x:=public.office_post();
 IF x->>'episode'<>'4' OR x#>>'{cards,0}'<>'1' THEN RAISE EXCEPTION 'archive'; END IF;
END $$;
ROLLBACK;
