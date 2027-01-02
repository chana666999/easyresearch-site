CREATE TABLE IF NOT EXISTS go_clicks (
  day TEXT NOT NULL,
  page TEXT NOT NULL,
  ref TEXT NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (day, page, ref)
);

-- Monthly cleanup, also run by the Worker cron:
-- DELETE FROM go_clicks WHERE day < date('now', '-13 months');
