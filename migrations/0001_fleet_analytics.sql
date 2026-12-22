CREATE TABLE IF NOT EXISTS fleet_metrics (
  event_id TEXT PRIMARY KEY,
  stamp INTEGER NOT NULL,
  site TEXT NOT NULL,
  browser TEXT NOT NULL,
  visit TEXT NOT NULL,
  audience TEXT NOT NULL,
  country TEXT NOT NULL,
  source TEXT NOT NULL,
  device TEXT NOT NULL,
  path TEXT NOT NULL,
  kind TEXT NOT NULL,
  seconds INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_fleet_stamp_aud ON fleet_metrics (stamp, audience, site);
CREATE INDEX IF NOT EXISTS idx_fleet_browser ON fleet_metrics (audience, browser, stamp);

CREATE TABLE IF NOT EXISTS fleet_access (
  slot TEXT PRIMARY KEY,
  digest TEXT NOT NULL,
  expires INTEGER NOT NULL
);
