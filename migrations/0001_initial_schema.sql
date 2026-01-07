-- Hilo Smart Mirror Database Schema

-- Table: Clients/Guests
CREATE TABLE IF NOT EXISTS guests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_number TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  language TEXT DEFAULT 'fr',
  check_in DATETIME NOT NULL,
  check_out DATETIME NOT NULL,
  guest_type TEXT DEFAULT 'leisure', -- 'leisure' or 'business'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table: Services disponibles
CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name_fr TEXT NOT NULL,
  name_en TEXT NOT NULL,
  category TEXT NOT NULL, -- 'food', 'wellness', 'facilities', 'info'
  description_fr TEXT,
  description_en TEXT,
  price REAL DEFAULT 0,
  icon TEXT, -- FontAwesome icon class
  available_start TIME, -- Disponibilité horaire
  available_end TIME,
  is_active INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table: Commandes
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guest_id INTEGER NOT NULL,
  service_id INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  total_price REAL NOT NULL,
  status TEXT DEFAULT 'pending', -- 'pending', 'confirmed', 'completed', 'cancelled'
  special_requests TEXT,
  ordered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME,
  FOREIGN KEY (guest_id) REFERENCES guests(id),
  FOREIGN KEY (service_id) REFERENCES services(id)
);

-- Table: Analytics/Interactions
CREATE TABLE IF NOT EXISTS interactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guest_id INTEGER NOT NULL,
  service_id INTEGER,
  action_type TEXT NOT NULL, -- 'view', 'click', 'order', 'cancel'
  interaction_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  time_of_day TEXT, -- 'morning', 'afternoon', 'evening', 'night'
  metadata TEXT, -- JSON metadata
  FOREIGN KEY (guest_id) REFERENCES guests(id),
  FOREIGN KEY (service_id) REFERENCES services(id)
);

-- Table: KPIs Snapshot (pour le dashboard admin)
CREATE TABLE IF NOT EXISTS daily_kpis (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date DATE NOT NULL,
  total_interactions INTEGER DEFAULT 0,
  total_orders INTEGER DEFAULT 0,
  total_revenue REAL DEFAULT 0,
  avg_order_value REAL DEFAULT 0,
  conversion_rate REAL DEFAULT 0,
  top_service_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (top_service_id) REFERENCES services(id)
);

-- Indexes pour performance
CREATE INDEX IF NOT EXISTS idx_guests_room ON guests(room_number);
CREATE INDEX IF NOT EXISTS idx_guests_checkin ON guests(check_in);
CREATE INDEX IF NOT EXISTS idx_orders_guest ON orders(guest_id);
CREATE INDEX IF NOT EXISTS idx_orders_service ON orders(service_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_interactions_guest ON interactions(guest_id);
CREATE INDEX IF NOT EXISTS idx_interactions_service ON interactions(service_id);
CREATE INDEX IF NOT EXISTS idx_interactions_time ON interactions(interaction_time);
CREATE INDEX IF NOT EXISTS idx_daily_kpis_date ON daily_kpis(date);
