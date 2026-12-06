CREATE TABLE IF NOT EXISTS game_daily (
  day TEXT NOT NULL,
  game_id TEXT NOT NULL,
  event TEXT NOT NULL,
  lang TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, game_id, event, lang)
);

CREATE INDEX IF NOT EXISTS idx_game_daily_day ON game_daily(day);
CREATE INDEX IF NOT EXISTS idx_game_daily_game ON game_daily(game_id);

CREATE TABLE IF NOT EXISTS search_daily (
  day TEXT NOT NULL,
  query TEXT NOT NULL,
  lang TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  zero_hits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, query, lang)
);

CREATE INDEX IF NOT EXISTS idx_search_daily_day ON search_daily(day);
