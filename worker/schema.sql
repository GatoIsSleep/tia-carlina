-- Un solo contador de visitas
CREATE TABLE IF NOT EXISTS contador (id INTEGER PRIMARY KEY CHECK (id = 1), visitas INTEGER NOT NULL);
INSERT OR IGNORE INTO contador (id, visitas) VALUES (1, 0);
