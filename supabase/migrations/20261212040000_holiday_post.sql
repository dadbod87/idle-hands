-- New project rows only. Preserve all previous thresholds and awards.
ALTER TABLE office_private.projects ALTER goal SET DEFAULT 15,
 ALTER minimum_contributors SET DEFAULT 2, ALTER minimum_days SET DEFAULT 4,
 ALTER stretch_goal SET DEFAULT 36, ALTER stretch_contributors SET DEFAULT 3,
 ALTER stretch_days SET DEFAULT 4;

-- Daily postmarks, anonymous baton passes and ballots are independent of income.
CREATE TABLE office_private.winter_post (
 actor uuid NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
 episode integer NOT NULL CHECK (episode BETWEEN 0 AND 3),
 day date NOT NULL, done boolean NOT NULL, PRIMARY KEY(actor,episode,day)
);
CREATE TABLE office_private.winter_votes (
 actor uuid NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
 episode integer NOT NULL CHECK (episode BETWEEN 0 AND 3),
 choice integer NOT NULL CHECK(choice BETWEEN 0 AND 2), PRIMARY KEY(actor,episode)
);
CREATE TABLE office_private.winter_pass (
 episode integer PRIMARY KEY CHECK(episode BETWEEN 0 AND 3),
 sender uuid NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
 recipient uuid REFERENCES public.players(id) ON DELETE SET NULL,
 CHECK(sender<>recipient)
);
CREATE TABLE office_private.winter_quiz (
 actor uuid NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
 episode integer NOT NULL CHECK(episode BETWEEN 0 AND 3),
 score integer NOT NULL CHECK(score BETWEEN 0 AND 3),PRIMARY KEY(actor,episode)
);
ALTER TABLE office_private.winter_quiz ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON office_private.winter_quiz FROM PUBLIC,anon,authenticated;
CREATE TABLE office_private.desk_cheers (
 week text NOT NULL,actor uuid NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
 target uuid NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
 PRIMARY KEY(week,actor,target), CHECK(actor<>target)
);
ALTER TABLE office_private.winter_post ENABLE ROW LEVEL SECURITY;
ALTER TABLE office_private.winter_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE office_private.winter_pass ENABLE ROW LEVEL SECURITY;
ALTER TABLE office_private.desk_cheers ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON office_private.winter_post,office_private.winter_votes,office_private.winter_pass,office_private.desk_cheers FROM PUBLIC,anon,authenticated;

CREATE FUNCTION public.office_post(p_action text DEFAULT 'read',p_period text DEFAULT '',p_choice integer DEFAULT NULL,p_target uuid DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE
 u uuid:=auth.uid(); clock_at timestamptz:=office_private.project_now();
 w text:=public.week_key(clock_at); d date:=(clock_at AT TIME ZONE 'America/Los_Angeles')::date;
 ep int:=floor(extract(epoch from(clock_at-'2026-12-12 00:00Z'::timestamptz))/604800)::int;
 period_key text:=w||'/'||d::text; active boolean:=ep between 0 and 3;
 puzzle int:=((d-'2026-12-11'::date)*5+ep*3+2)%12;
 prev_at timestamptz:=clock_at-interval '168 hours';
 quiz_open boolean:=active AND extract(isodow FROM d) BETWEEN 3 AND 5 AND (clock_at-public.week_started(clock_at))>=interval '4 days';
 answer int:=(ARRAY[11,21,5,15])[ep+1];
 packet jsonb; prior float8; totals jsonb; claimed boolean;
BEGIN
 IF u IS NULL OR NOT EXISTS(SELECT 1 FROM public.players WHERE id=u AND signed_at IS NOT NULL) THEN RAISE EXCEPTION 'Badge in first'; END IF;
 IF p_action IS DISTINCT FROM 'read' THEN
  IF p_period IS DISTINCT FROM period_key THEN RAISE EXCEPTION 'The day changed. Refresh the post.'; END IF;
  IF p_action='cheer' THEN
   IF p_target=u OR NOT EXISTS(SELECT 1 FROM public.players WHERE id=p_target AND signed_at IS NOT NULL) THEN RAISE EXCEPTION 'Choose another desk'; END IF;
   INSERT INTO office_private.desk_cheers VALUES(w,u,p_target) ON CONFLICT DO NOTHING;
  ELSIF NOT active THEN RAISE EXCEPTION 'The winter post has closed';
  ELSIF p_action='solve' THEN
   IF p_choice IS NULL OR p_choice NOT BETWEEN 0 AND 11 THEN RAISE EXCEPTION 'Choose a stop'; END IF;
   INSERT INTO office_private.winter_post VALUES(u,ep,d,p_choice=puzzle)
     ON CONFLICT(actor,episode,day) DO UPDATE SET done=true WHERE excluded.done AND NOT winter_post.done;
  ELSIF p_action='quiz' THEN
   IF NOT quiz_open OR p_choice IS NULL OR p_choice NOT BETWEEN 0 AND 26 THEN RAISE EXCEPTION 'Round unavailable'; END IF;
   INSERT INTO office_private.winter_quiz VALUES(u,ep,
    (p_choice/9=answer/9)::int+((p_choice/3)%3=(answer/3)%3)::int+(p_choice%3=answer%3)::int)
   ON CONFLICT DO NOTHING;
  ELSIF p_action='vote' THEN
   INSERT INTO office_private.winter_votes VALUES(u,ep,p_choice)
   ON CONFLICT(actor,episode) DO UPDATE SET choice=excluded.choice;
  ELSIF p_action='pass' THEN
   IF NOT EXISTS(SELECT 1 FROM office_private.winter_post WHERE actor=u AND episode=ep AND done) THEN RAISE EXCEPTION 'Earn a postmark first'; END IF;
   INSERT INTO office_private.winter_pass VALUES(ep,u,NULL)
    ON CONFLICT(episode) DO UPDATE SET recipient=u WHERE winter_pass.sender<>u AND winter_pass.recipient IS NULL;
  ELSE RAISE EXCEPTION 'Unknown post action'; END IF;
 END IF;
 SELECT x.weekly_earnings INTO prior FROM office_private.race_batches b JOIN office_private.race_points x ON x.batch=b.id
 WHERE x.player=u AND b.week=public.week_key(prev_at) AND b.recorded_at BETWEEN prev_at-interval '6 minutes' AND prev_at ORDER BY b.recorded_at DESC LIMIT 1;
 SELECT jsonb_object_agg(t.episode,t.counts) INTO totals FROM (
  SELECT episode,jsonb_build_array(count(*) FILTER(WHERE choice=0),count(*) FILTER(WHERE choice=1),count(*) FILTER(WHERE choice=2)) counts
  FROM office_private.winter_votes GROUP BY episode) t;
 SELECT done INTO claimed FROM office_private.winter_post WHERE actor=u AND episode=ep AND day=d;
 SELECT jsonb_build_object('period',period_key,'episode',ep,'puzzle',puzzle,'done',claimed,'previous',prior,
  'quiz_open',quiz_open,
  'rounds',coalesce((SELECT jsonb_object_agg(t.episode,jsonb_build_object('score',t.score,'place',t.place,'players',t.players))
    FROM (SELECT actor,episode,score,rank() OVER(PARTITION BY episode ORDER BY score DESC) place,
     count(*) OVER(PARTITION BY episode) players FROM office_private.winter_quiz)t WHERE t.actor=u),'{}'),
  'marks',(SELECT count(*) FROM office_private.winter_post WHERE episode=ep AND done),
  'cards',coalesce((SELECT jsonb_object_agg(t.episode,t.n) FROM (SELECT episode,count(*) n FROM office_private.winter_post WHERE actor=u AND done GROUP BY episode)t),'{}'),
  'votes',coalesce(totals,'{}'),'vote',(SELECT choice FROM office_private.winter_votes WHERE actor=u AND episode=ep),
  'pass',coalesce((SELECT CASE WHEN recipient IS NOT NULL THEN 'delivered' WHEN sender=u THEN 'waiting' ELSE 'ready' END FROM office_private.winter_pass WHERE episode=ep),'empty'),
  'cheers',(SELECT count(*) FROM office_private.desk_cheers WHERE week=w AND target=u),
  'sent',coalesce((SELECT jsonb_agg(target) FROM office_private.desk_cheers WHERE week=w AND actor=u),'[]'),
  'starred',coalesce((SELECT jsonb_agg(actor) FROM (SELECT actor FROM office_private.winter_post WHERE episode=ep AND done GROUP BY actor HAVING count(*)>=3)t),'[]')
 ) INTO packet;
 RETURN packet;
END $$;
REVOKE ALL ON FUNCTION public.office_post(text,text,integer,uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.office_post(text,text,integer,uuid) TO authenticated;
