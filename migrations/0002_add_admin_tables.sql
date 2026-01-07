-- Migration 0002: Ajout des tables Admin (Miroirs + Utilisateurs)

-- Table: Miroirs (Devices)
CREATE TABLE IF NOT EXISTS mirrors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  device_id TEXT UNIQUE NOT NULL, -- ex: HILO-301
  room_number TEXT NOT NULL,
  ip_address TEXT NOT NULL,
  status TEXT DEFAULT 'active', -- 'active', 'inactive', 'maintenance'
  firmware_version TEXT DEFAULT '1.0.0',
  last_ping DATETIME DEFAULT CURRENT_TIMESTAMP,
  total_interactions INTEGER DEFAULT 0,
  total_revenue REAL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table: Utilisateurs Admin
CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL, -- MOCKUP: stocké en clair pour démo
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL, -- 'super_admin', 'admin', 'manager', 'viewer'
  position TEXT, -- Poste: Directeur Général, etc.
  status TEXT DEFAULT 'active', -- 'active', 'inactive'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes pour performance
CREATE INDEX IF NOT EXISTS idx_mirrors_device ON mirrors(device_id);
CREATE INDEX IF NOT EXISTS idx_mirrors_room ON mirrors(room_number);
CREATE INDEX IF NOT EXISTS idx_mirrors_status ON mirrors(status);
CREATE INDEX IF NOT EXISTS idx_admin_users_username ON admin_users(username);
CREATE INDEX IF NOT EXISTS idx_admin_users_role ON admin_users(role);
