-- Marcha de Legiones: esquema inicial

CREATE TABLE accounts (
  id          TEXT PRIMARY KEY,            -- ID público de jugador (6-9 dígitos)
  name        TEXT NOT NULL,
  google_sub  TEXT UNIQUE,                 -- vínculo con cuenta Google (NULL = invitado)
  is_dev      INTEGER NOT NULL DEFAULT 0,  -- permite cambiar de bando (solo desarrollo)
  banned      INTEGER NOT NULL DEFAULT 0,
  created_at  INTEGER NOT NULL
);

CREATE TABLE sessions (
  token_hash  TEXT PRIMARY KEY,            -- sha256 del token; el token real solo lo tiene el teléfono
  account_id  TEXT NOT NULL REFERENCES accounts(id),
  created_at  INTEGER NOT NULL,
  last_seen   INTEGER NOT NULL
);
CREATE INDEX sessions_acc ON sessions(account_id);

CREATE TABLE servers (
  id          TEXT PRIMARY KEY,            -- s1, s2...
  name        TEXT NOT NULL,
  opened_at   INTEGER NOT NULL,
  cap         INTEGER NOT NULL DEFAULT 5000,  -- personajes máximos antes de "Lleno"
  hidden      INTEGER NOT NULL DEFAULT 0
);

-- Un personaje por cuenta y servidor. El bando no se puede cambiar.
CREATE TABLE characters (
  account_id  TEXT NOT NULL REFERENCES accounts(id),
  server_id   TEXT NOT NULL REFERENCES servers(id),
  fac         TEXT NOT NULL CHECK (fac IN ('humanos','monstruos')),
  name        TEXT NOT NULL,
  save        TEXT,                        -- partida (JSON)
  ver         INTEGER NOT NULL DEFAULT 0,  -- versión para evitar pisar guardados
  best        INTEGER NOT NULL DEFAULT 1,  -- mejor oleada (ranking)
  power       INTEGER NOT NULL DEFAULT 0,  -- poder de combate (ranking)
  gems        INTEGER NOT NULL DEFAULT 0,
  allow_gems  INTEGER NOT NULL DEFAULT 0,  -- gemas compradas ya entregadas (antitrampas)
  flags       INTEGER NOT NULL DEFAULT 0,  -- avisos de trampa
  created_at  INTEGER NOT NULL,
  saved_at    INTEGER NOT NULL,
  PRIMARY KEY (account_id, server_id)
);
CREATE INDEX chars_power ON characters(server_id, power DESC);
CREATE INDEX chars_best  ON characters(server_id, best DESC);

-- Compras de Google Play (el token es único: evita cobrar/entregar dos veces)
CREATE TABLE purchases (
  token       TEXT PRIMARY KEY,
  account_id  TEXT NOT NULL,
  server_id   TEXT NOT NULL,
  product     TEXT NOT NULL,
  order_id    TEXT,
  created_at  INTEGER NOT NULL
);

-- Recompensas pendientes de entregar al juego (compras, regalos del soporte)
CREATE TABLE grants (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id  TEXT NOT NULL,
  server_id   TEXT NOT NULL,
  items       TEXT NOT NULL,               -- JSON [{t:'gems',v:100},...]
  reason      TEXT NOT NULL,
  created_at  INTEGER NOT NULL,
  acked_at    INTEGER
);
CREATE INDEX grants_pending ON grants(account_id, server_id, acked_at);

INSERT INTO servers (id,name,opened_at,cap) VALUES
  ('s1','Albor',  1767225600000, 5000),
  ('s2','Brasa',  1772323200000, 5000);
