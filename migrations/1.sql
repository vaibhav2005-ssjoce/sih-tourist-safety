
CREATE TABLE tourists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  blockchain_id TEXT UNIQUE,
  name TEXT NOT NULL,
  nationality TEXT,
  current_location_lat REAL,
  current_location_lng REAL,
  current_location_address TEXT,
  risk_score INTEGER DEFAULT 0,
  status TEXT DEFAULT 'safe',
  health_info TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tourist_id INTEGER,
  alert_type TEXT NOT NULL,
  description TEXT,
  location_lat REAL,
  location_lng REAL,
  location_address TEXT,
  status TEXT DEFAULT 'open',
  severity TEXT DEFAULT 'medium',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE emergency_cases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tourist_id INTEGER,
  case_type TEXT NOT NULL,
  description TEXT,
  last_known_location_lat REAL,
  last_known_location_lng REAL,
  last_known_location_address TEXT,
  status TEXT DEFAULT 'active',
  assigned_officer_id TEXT,
  medical_info TEXT,
  priority TEXT DEFAULT 'high',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE geo_fences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  zone_type TEXT NOT NULL,
  boundary_coords TEXT NOT NULL,
  is_safe_zone BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tourists_blockchain_id ON tourists(blockchain_id);
CREATE INDEX idx_tourists_status ON tourists(status);
CREATE INDEX idx_alerts_tourist_id ON alerts(tourist_id);
CREATE INDEX idx_alerts_status ON alerts(status);
CREATE INDEX idx_alerts_created_at ON alerts(created_at);
CREATE INDEX idx_emergency_cases_tourist_id ON emergency_cases(tourist_id);
CREATE INDEX idx_emergency_cases_status ON emergency_cases(status);
