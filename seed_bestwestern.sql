-- ============================================================================
-- HILO SMART MIRROR - BEST WESTERN CENTRE-VILLE MONTRÉAL
-- Seed Data Complet (150 miroirs, 8 utilisateurs admin, 19 services)
-- Scénario: Réaliste Conservateur (65% utilisation, 52,000 CAD/30j)
-- ============================================================================

-- ============================================================================
-- 1. SERVICES BEST WESTERN (19 services, 6 catégories)
-- ============================================================================

-- Catégorie 1: FOOD & BEVERAGE (6 services)
INSERT INTO services (name_fr, name_en, category, description_fr, description_en, price, icon, available_start, available_end) VALUES
('Restaurant sur place', 'Restaurant On-Site', 'food_beverage', 'Restaurant gastronomique de l''hôtel', 'Hotel gourmet restaurant', 25.00, 'utensils', '07:00', '22:00'),
('Bar/Bistro 1242', 'Bar/Bistro 1242', 'food_beverage', 'Bar et bistro de l''hôtel', 'Hotel bar and bistro', 12.00, 'cocktail', '11:00', '23:00'),
('Room Service - Petit-déjeuner', 'Room Service - Breakfast', 'food_beverage', 'Petit-déjeuner en chambre', 'Breakfast in room', 18.00, 'coffee', '06:00', '11:00'),
('Room Service - Déjeuner', 'Room Service - Lunch', 'food_beverage', 'Déjeuner en chambre', 'Lunch in room', 22.00, 'burger', '11:30', '14:30'),
('Room Service - Dîner', 'Room Service - Dinner', 'food_beverage', 'Dîner en chambre', 'Dinner in room', 28.00, 'pizza-slice', '18:00', '22:00'),
('Machine à café (en chambre)', 'Coffee/Tea Maker (In-Room)', 'food_beverage', 'Café et thé disponibles en chambre', 'Coffee and tea available in room', 0.00, 'mug-hot', '00:00', '23:59');

-- Catégorie 2: BUSINESS SERVICES (4 services)
INSERT INTO services (name_fr, name_en, category, description_fr, description_en, price, icon, available_start, available_end) VALUES
('Business Center', 'Business Center', 'business', 'Centre d''affaires 24/7', '24/7 business center', 0.00, 'laptop', '00:00', '23:59'),
('Salles de réunion/conférence', 'Meeting/Conference Rooms', 'business', 'Réservation de salles de réunion', 'Meeting room reservation', 150.00, 'users', '08:00', '18:00'),
('Services de copie/impression', 'Copy/Print Services', 'business', 'Photocopies et impressions', 'Copy and print services', 5.00, 'print', '00:00', '23:59'),
('Services de fax', 'Fax Services', 'business', 'Envoi et réception de fax', 'Fax send and receive', 3.00, 'fax', '00:00', '23:59');

-- Catégorie 3: FITNESS & WELLNESS (3 services)
INSERT INTO services (name_fr, name_en, category, description_fr, description_en, price, icon, available_start, available_end) VALUES
('Salle d''exercice', 'Exercise Facility', 'fitness', 'Accès à la salle de sport (6h-22h)', 'Gym access (6am-10pm)', 0.00, 'dumbbell', '06:00', '22:00'),
('Réservation équipement gym', 'Gym Equipment Reservation', 'fitness', 'Réservation d''équipements spécifiques', 'Reserve specific equipment', 0.00, 'heartbeat', '06:00', '22:00'),
('Salon de coiffure Chez George', 'Barber Shop (Chez George)', 'fitness', 'Salon de coiffure (Mar-Sam)', 'Barber shop (Tue-Sat)', 35.00, 'cut', '09:00', '17:00');

-- Catégorie 4: HOTEL SERVICES (3 services)
INSERT INTO services (name_fr, name_en, category, description_fr, description_en, price, icon, available_start, available_end) VALUES
('Appel réveil', 'Wake-up Call', 'hotel_services', 'Service d''appel réveil', 'Wake-up call service', 0.00, 'bell', '00:00', '23:59'),
('Demande de ménage', 'Housekeeping Request', 'hotel_services', 'Demande de service de ménage', 'Housekeeping service request', 0.00, 'broom', '08:00', '17:00'),
('Check-out express', 'Express Checkout', 'hotel_services', 'Procédure de départ rapide', 'Fast checkout procedure', 0.00, 'check-circle', '00:00', '23:59');

-- Catégorie 5: RETAIL (2 services)
INSERT INTO services (name_fr, name_en, category, description_fr, description_en, price, icon, available_start, available_end) VALUES
('Boutique de cadeaux/kiosque', 'Gift Shop/Newsstand', 'retail', 'Boutique de cadeaux et journaux', 'Gift shop and newsstand', 15.00, 'gift', '08:00', '20:00'),
('Dépanneur', 'Convenience Store', 'retail', 'Dépanneur 24/7', '24/7 convenience store', 10.00, 'store', '00:00', '23:59');

-- Catégorie 6: INFORMATION (1 service)
INSERT INTO services (name_fr, name_en, category, description_fr, description_en, price, icon, available_start, available_end) VALUES
('Informations hôtel et plans', 'Hotel Info & Floor Plans', 'information', 'Informations et plans d''étage', 'Hotel information and floor plans', 0.00, 'info-circle', '00:00', '23:59');

-- ============================================================================
-- 2. UTILISATEURS ADMIN (8 employés Best Western)
-- ============================================================================

INSERT INTO admin_users (username, password, full_name, email, role, position, status) VALUES
('admin', 'admin', 'Marie Leblanc', 'm.leblanc@bestwestern.com', 'super_admin', 'Directrice Générale', 'active'),
('jdupont', 'demo123', 'Jean Dupont', 'j.dupont@bestwestern.com', 'admin', 'Directeur Opérations', 'active'),
('smartin', 'demo123', 'Sophie Martin', 's.martin@bestwestern.com', 'manager', 'Manager Front Desk', 'active'),
('pgagnon', 'demo123', 'Pierre Gagnon', 'p.gagnon@bestwestern.com', 'admin', 'Chef Concierge', 'active'),
('iroy', 'demo123', 'Isabelle Roy', 'i.roy@bestwestern.com', 'manager', 'Responsable Housekeeping', 'active'),
('mtremblay', 'demo123', 'Marc Tremblay', 'm.tremblay@bestwestern.com', 'admin', 'IT Manager', 'active'),
('jfortin', 'demo123', 'Julie Fortin', 'j.fortin@bestwestern.com', 'manager', 'Marketing Manager', 'inactive'),
('fcote', 'demo123', 'François Côté', 'f.cote@bestwestern.com', 'manager', 'Revenue Manager', 'active');

-- ============================================================================
-- 3. MIROIRS (150 chambres, distribution réaliste)
-- ============================================================================

-- 97 miroirs ACTIFS (65% utilisation)
-- 50 miroirs INACTIFS (33%)
-- 3 miroirs MAINTENANCE (2%)

-- Chambres 301-350 (50 chambres) - Étage 3
INSERT INTO mirrors (device_id, room_number, ip_address, status, total_interactions, total_revenue) VALUES
('HILO-301', '301', '192.168.1.101', 'active', 47, 342.00),
('HILO-302', '302', '192.168.1.102', 'active', 38, 276.00),
('HILO-303', '303', '192.168.1.103', 'inactive', 0, 0.00),
('HILO-304', '304', '192.168.1.104', 'active', 52, 398.00),
('HILO-305', '305', '192.168.1.105', 'maintenance', 0, 0.00),
('HILO-306', '306', '192.168.1.106', 'active', 29, 210.00),
('HILO-307', '307', '192.168.1.107', 'inactive', 0, 0.00),
('HILO-308', '308', '192.168.1.108', 'active', 41, 318.00),
('HILO-309', '309', '192.168.1.109', 'active', 35, 264.00),
('HILO-310', '310', '192.168.1.110', 'inactive', 0, 0.00),
('HILO-311', '311', '192.168.1.111', 'active', 44, 329.00),
('HILO-312', '312', '192.168.1.112', 'active', 31, 228.00),
('HILO-313', '313', '192.168.1.113', 'inactive', 0, 0.00),
('HILO-314', '314', '192.168.1.114', 'active', 38, 285.00),
('HILO-315', '315', '192.168.1.115', 'active', 42, 312.00),
('HILO-316', '316', '192.168.1.116', 'inactive', 0, 0.00),
('HILO-317', '317', '192.168.1.117', 'active', 36, 270.00),
('HILO-318', '318', '192.168.1.118', 'active', 40, 298.00),
('HILO-319', '319', '192.168.1.119', 'inactive', 0, 0.00),
('HILO-320', '320', '192.168.1.120', 'active', 33, 245.00),
('HILO-321', '321', '192.168.1.121', 'active', 37, 278.00),
('HILO-322', '322', '192.168.1.122', 'inactive', 0, 0.00),
('HILO-323', '323', '192.168.1.123', 'active', 45, 338.00),
('HILO-324', '324', '192.168.1.124', 'active', 30, 220.00),
('HILO-325', '325', '192.168.1.125', 'inactive', 0, 0.00),
('HILO-326', '326', '192.168.1.126', 'active', 39, 291.00),
('HILO-327', '327', '192.168.1.127', 'active', 43, 322.00),
('HILO-328', '328', '192.168.1.128', 'inactive', 0, 0.00),
('HILO-329', '329', '192.168.1.129', 'active', 34, 254.00),
('HILO-330', '330', '192.168.1.130', 'active', 41, 307.00),
('HILO-331', '331', '192.168.1.131', 'inactive', 0, 0.00),
('HILO-332', '332', '192.168.1.132', 'active', 46, 345.00),
('HILO-333', '333', '192.168.1.133', 'active', 32, 238.00),
('HILO-334', '334', '192.168.1.134', 'inactive', 0, 0.00),
('HILO-335', '335', '192.168.1.135', 'active', 37, 275.00),
('HILO-336', '336', '192.168.1.136', 'active', 40, 299.00),
('HILO-337', '337', '192.168.1.137', 'inactive', 0, 0.00),
('HILO-338', '338', '192.168.1.138', 'active', 35, 262.00),
('HILO-339', '339', '192.168.1.139', 'active', 39, 290.00),
('HILO-340', '340', '192.168.1.140', 'inactive', 0, 0.00),
('HILO-341', '341', '192.168.1.141', 'active', 42, 315.00),
('HILO-342', '342', '192.168.1.142', 'active', 31, 230.00),
('HILO-343', '343', '192.168.1.143', 'inactive', 0, 0.00),
('HILO-344', '344', '192.168.1.144', 'active', 38, 283.00),
('HILO-345', '345', '192.168.1.145', 'active', 44, 330.00),
('HILO-346', '346', '192.168.1.146', 'inactive', 0, 0.00),
('HILO-347', '347', '192.168.1.147', 'active', 36, 268.00),
('HILO-348', '348', '192.168.1.148', 'active', 40, 296.00),
('HILO-349', '349', '192.168.1.149', 'inactive', 0, 0.00),
('HILO-350', '350', '192.168.1.150', 'active', 33, 246.00);

-- Chambres 401-450 (50 chambres) - Étage 4
INSERT INTO mirrors (device_id, room_number, ip_address, status, total_interactions, total_revenue) VALUES
('HILO-401', '401', '192.168.2.101', 'active', 48, 358.00),
('HILO-402', '402', '192.168.2.102', 'active', 39, 288.00),
('HILO-403', '403', '192.168.2.103', 'inactive', 0, 0.00),
('HILO-404', '404', '192.168.2.104', 'active', 50, 375.00),
('HILO-405', '405', '192.168.2.105', 'active', 61, 456.00),
('HILO-406', '406', '192.168.2.106', 'inactive', 0, 0.00),
('HILO-407', '407', '192.168.2.107', 'active', 34, 252.00),
('HILO-408', '408', '192.168.2.108', 'active', 42, 314.00),
('HILO-409', '409', '192.168.2.109', 'inactive', 0, 0.00),
('HILO-410', '410', '192.168.2.110', 'active', 37, 277.00),
('HILO-411', '411', '192.168.2.111', 'maintenance', 0, 0.00),
('HILO-412', '412', '192.168.2.112', 'active', 45, 337.00),
('HILO-413', '413', '192.168.2.113', 'inactive', 0, 0.00),
('HILO-414', '414', '192.168.2.114', 'active', 32, 237.00),
('HILO-415', '415', '192.168.2.115', 'active', 41, 305.00),
('HILO-416', '416', '192.168.2.116', 'inactive', 0, 0.00),
('HILO-417', '417', '192.168.2.117', 'active', 38, 284.00),
('HILO-418', '418', '192.168.2.118', 'active', 43, 321.00),
('HILO-419', '419', '192.168.2.119', 'inactive', 0, 0.00),
('HILO-420', '420', '192.168.2.120', 'active', 35, 261.00),
('HILO-421', '421', '192.168.2.121', 'active', 40, 298.00),
('HILO-422', '422', '192.168.2.122', 'inactive', 0, 0.00),
('HILO-423', '423', '192.168.2.123', 'active', 46, 344.00),
('HILO-424', '424', '192.168.2.124', 'active', 31, 229.00),
('HILO-425', '425', '192.168.2.125', 'inactive', 0, 0.00),
('HILO-426', '426', '192.168.2.126', 'active', 39, 289.00),
('HILO-427', '427', '192.168.2.127', 'active', 44, 328.00),
('HILO-428', '428', '192.168.2.128', 'inactive', 0, 0.00),
('HILO-429', '429', '192.168.2.129', 'active', 33, 247.00),
('HILO-430', '430', '192.168.2.130', 'active', 42, 313.00),
('HILO-431', '431', '192.168.2.131', 'inactive', 0, 0.00),
('HILO-432', '432', '192.168.2.132', 'active', 47, 352.00),
('HILO-433', '433', '192.168.2.133', 'active', 36, 267.00),
('HILO-434', '434', '192.168.2.134', 'inactive', 0, 0.00),
('HILO-435', '435', '192.168.2.135', 'active', 38, 282.00),
('HILO-436', '436', '192.168.2.136', 'active', 41, 306.00),
('HILO-437', '437', '192.168.2.137', 'inactive', 0, 0.00),
('HILO-438', '438', '192.168.2.138', 'active', 34, 255.00),
('HILO-439', '439', '192.168.2.139', 'active', 40, 295.00),
('HILO-440', '440', '192.168.2.140', 'inactive', 0, 0.00),
('HILO-441', '441', '192.168.2.141', 'active', 43, 320.00),
('HILO-442', '442', '192.168.2.142', 'active', 30, 223.00),
('HILO-443', '443', '192.168.2.143', 'inactive', 0, 0.00),
('HILO-444', '444', '192.168.2.144', 'active', 37, 276.00),
('HILO-445', '445', '192.168.2.145', 'active', 45, 336.00),
('HILO-446', '446', '192.168.2.146', 'inactive', 0, 0.00),
('HILO-447', '447', '192.168.2.147', 'active', 35, 260.00),
('HILO-448', '448', '192.168.2.148', 'active', 39, 291.00),
('HILO-449', '449', '192.168.2.149', 'inactive', 0, 0.00),
('HILO-450', '450', '192.168.2.150', 'active', 32, 239.00);

-- Chambres 501-550 (50 chambres) - Étage 5
INSERT INTO mirrors (device_id, room_number, ip_address, status, total_interactions, total_revenue) VALUES
('HILO-501', '501', '192.168.3.101', 'active', 49, 365.00),
('HILO-502', '502', '192.168.3.102', 'active', 38, 283.00),
('HILO-503', '503', '192.168.3.103', 'inactive', 0, 0.00),
('HILO-504', '504', '192.168.3.104', 'active', 51, 382.00),
('HILO-505', '505', '192.168.3.105', 'active', 29, 215.00),
('HILO-506', '506', '192.168.3.106', 'inactive', 0, 0.00),
('HILO-507', '507', '192.168.3.107', 'active', 41, 308.00),
('HILO-508', '508', '192.168.3.108', 'active', 36, 266.00),
('HILO-509', '509', '192.168.3.109', 'inactive', 0, 0.00),
('HILO-510', '510', '192.168.3.110', 'active', 44, 326.00),
('HILO-511', '511', '192.168.3.111', 'active', 32, 238.00),
('HILO-512', '512', '192.168.3.112', 'active', 55, 412.00),
('HILO-513', '513', '192.168.3.113', 'inactive', 0, 0.00),
('HILO-514', '514', '192.168.3.114', 'active', 39, 289.00),
('HILO-515', '515', '192.168.3.115', 'maintenance', 0, 0.00),
('HILO-516', '516', '192.168.3.116', 'inactive', 0, 0.00),
('HILO-517', '517', '192.168.3.117', 'active', 37, 274.00),
('HILO-518', '518', '192.168.3.118', 'active', 42, 315.00),
('HILO-519', '519', '192.168.3.119', 'inactive', 0, 0.00),
('HILO-520', '520', '192.168.3.120', 'active', 34, 253.00),
('HILO-521', '521', '192.168.3.121', 'active', 40, 297.00),
('HILO-522', '522', '192.168.3.122', 'inactive', 0, 0.00),
('HILO-523', '523', '192.168.3.123', 'active', 46, 343.00),
('HILO-524', '524', '192.168.3.124', 'active', 31, 228.00),
('HILO-525', '525', '192.168.3.125', 'inactive', 0, 0.00),
('HILO-526', '526', '192.168.3.126', 'active', 38, 286.00),
('HILO-527', '527', '192.168.3.127', 'active', 43, 322.00),
('HILO-528', '528', '192.168.3.128', 'inactive', 0, 0.00),
('HILO-529', '529', '192.168.3.129', 'active', 33, 246.00),
('HILO-530', '530', '192.168.3.130', 'active', 41, 306.00),
('HILO-531', '531', '192.168.3.131', 'inactive', 0, 0.00),
('HILO-532', '532', '192.168.3.132', 'active', 47, 351.00),
('HILO-533', '533', '192.168.3.133', 'active', 35, 261.00),
('HILO-534', '534', '192.168.3.134', 'inactive', 0, 0.00),
('HILO-535', '535', '192.168.3.135', 'active', 37, 277.00),
('HILO-536', '536', '192.168.3.136', 'active', 40, 298.00),
('HILO-537', '537', '192.168.3.137', 'inactive', 0, 0.00),
('HILO-538', '538', '192.168.3.138', 'active', 34, 254.00),
('HILO-539', '539', '192.168.3.139', 'active', 39, 291.00),
('HILO-540', '540', '192.168.3.140', 'inactive', 0, 0.00),
('HILO-541', '541', '192.168.3.141', 'active', 42, 315.00),
('HILO-542', '542', '192.168.3.142', 'active', 30, 222.00),
('HILO-543', '543', '192.168.3.143', 'inactive', 0, 0.00),
('HILO-544', '544', '192.168.3.144', 'active', 36, 269.00),
('HILO-545', '545', '192.168.3.145', 'active', 44, 331.00),
('HILO-546', '546', '192.168.3.146', 'inactive', 0, 0.00),
('HILO-547', '547', '192.168.3.147', 'active', 35, 259.00),
('HILO-548', '548', '192.168.3.148', 'active', 39, 290.00),
('HILO-549', '549', '192.168.3.149', 'inactive', 0, 0.00),
('HILO-550', '550', '192.168.3.150', 'active', 32, 238.00);

-- ============================================================================
-- 4. GUESTS (5 Personas: Affaires, Loisir, Famille, Corporate, Senior)
-- ============================================================================

-- Persona 1: Voyageurs d'Affaires (35% du flux)
INSERT INTO guests (room_number, first_name, last_name, language, check_in, check_out, guest_type) VALUES
('302', 'John', 'Smith', 'en', '2026-01-06 14:00:00', '2026-01-08 11:00:00', 'business'),
('404', 'David', 'Johnson', 'en', '2026-01-06 13:00:00', '2026-01-07 11:00:00', 'business'),
('501', 'Michael', 'Brown', 'en', '2026-01-05 14:00:00', '2026-01-09 12:00:00', 'business');

-- Persona 2: Touristes Loisir (30% du flux)
INSERT INTO guests (room_number, first_name, last_name, language, check_in, check_out, guest_type) VALUES
('301', 'Sophie', 'Martin', 'fr', '2026-01-05 15:00:00', '2026-01-09 11:00:00', 'leisure'),
('303', 'Marie', 'Dubois', 'fr', '2026-01-04 16:00:00', '2026-01-10 10:00:00', 'leisure'),
('512', 'Emma', 'Tremblay', 'fr', '2026-01-07 15:00:00', '2026-01-12 11:00:00', 'leisure');

-- Persona 3: Famille (15% du flux)
INSERT INTO guests (room_number, first_name, last_name, language, check_in, check_out, guest_type) VALUES
('405', 'Robert', 'Wilson', 'en', '2026-01-07 13:00:00', '2026-01-12 11:00:00', 'family');

-- Persona 4: Corporate/Groupe (10% du flux)
INSERT INTO guests (room_number, first_name, last_name, language, check_in, check_out, guest_type) VALUES
('502', 'Julie', 'Gagnon', 'fr', '2026-01-06 16:00:00', '2026-01-11 10:00:00', 'corporate');

-- Persona 5: Senior/Retraité (10% du flux)
-- (Pas de seed détaillé pour simplifier - peut être ajouté)

-- ============================================================================
-- FIN DU SEED DATA BEST WESTERN
-- ============================================================================
