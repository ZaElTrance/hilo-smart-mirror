-- Seed data: Services de l'hôtel

-- FOOD & BEVERAGE
INSERT INTO services (name_fr, name_en, category, description_fr, description_en, price, icon, available_start, available_end) VALUES
('Petit-déjeuner continental', 'Continental Breakfast', 'food', 'Petit-déjeuner complet livré en chambre', 'Full breakfast delivered to your room', 25.00, 'fa-coffee', '06:00', '11:00'),
('Petit-déjeuner express', 'Express Breakfast', 'food', 'Café et viennoiseries', 'Coffee and pastries', 12.00, 'fa-mug-hot', '06:00', '11:00'),
('Room Service - Déjeuner', 'Room Service - Lunch', 'food', 'Menu déjeuner complet', 'Full lunch menu', 35.00, 'fa-utensils', '11:30', '14:30'),
('Room Service - Dîner', 'Room Service - Dinner', 'food', 'Menu dîner gastronomique', 'Gourmet dinner menu', 55.00, 'fa-wine-glass', '18:00', '22:00'),
('Collation tardive', 'Late Night Snack', 'food', 'Snacks et boissons', 'Snacks and beverages', 15.00, 'fa-cookie', '22:00', '02:00'),
('Bouteille de vin', 'Wine Bottle', 'food', 'Sélection de vins premium', 'Premium wine selection', 45.00, 'fa-wine-bottle', '00:00', '23:59'),

-- WELLNESS & SPA
('Massage relaxant 60min', 'Relaxing Massage 60min', 'wellness', 'Massage complet du corps', 'Full body massage', 120.00, 'fa-spa', '09:00', '20:00'),
('Massage express 30min', 'Express Massage 30min', 'wellness', 'Massage ciblé dos et épaules', 'Targeted back and shoulders', 65.00, 'fa-hands', '09:00', '20:00'),
('Soin du visage', 'Facial Treatment', 'wellness', 'Soin du visage complet', 'Complete facial treatment', 95.00, 'fa-face-smile', '09:00', '20:00'),
('Manucure & Pédicure', 'Manicure & Pedicure', 'wellness', 'Soins des mains et pieds', 'Hand and foot care', 75.00, 'fa-hand-sparkles', '09:00', '18:00'),
('Accès spa privé', 'Private Spa Access', 'wellness', 'Spa privé 2 heures', 'Private spa 2 hours', 150.00, 'fa-hot-tub', '10:00', '22:00'),

-- FACILITIES
('Réservation gym', 'Gym Reservation', 'facilities', 'Accès gym 24/7', '24/7 gym access', 0.00, 'fa-dumbbell', '00:00', '23:59'),
('Service de blanchisserie express', 'Express Laundry Service', 'facilities', 'Retour en 4 heures', 'Return in 4 hours', 30.00, 'fa-shirt', '08:00', '20:00'),
('Service de conciergerie', 'Concierge Service', 'facilities', 'Assistance personnalisée', 'Personalized assistance', 0.00, 'fa-concierge-bell', '07:00', '23:00'),
('Location vélo', 'Bike Rental', 'facilities', 'Vélo pour la journée', 'Bike for the day', 20.00, 'fa-bicycle', '08:00', '18:00'),
('Transfert aéroport', 'Airport Transfer', 'facilities', 'Navette privée aéroport', 'Private airport shuttle', 85.00, 'fa-car', '00:00', '23:59'),

-- INFO
('Informations Check-out', 'Check-out Information', 'info', 'Horaire et procédure', 'Schedule and procedure', 0.00, 'fa-door-open', '00:00', '23:59'),
('Connexion Wi-Fi', 'Wi-Fi Connection', 'info', 'Instructions de connexion', 'Connection instructions', 0.00, 'fa-wifi', '00:00', '23:59'),
('Activités locales', 'Local Activities', 'info', 'Attractions et événements', 'Attractions and events', 0.00, 'fa-map-marked-alt', '00:00', '23:59'),
('Services d''urgence', 'Emergency Services', 'info', 'Contacts urgents', 'Emergency contacts', 0.00, 'fa-phone', '00:00', '23:59');

-- Seed data: Guests fictifs
INSERT INTO guests (room_number, first_name, last_name, language, check_in, check_out, guest_type) VALUES
('301', 'Sophie', 'Martin', 'fr', '2026-01-05 15:00:00', '2026-01-09 11:00:00', 'leisure'),
('302', 'John', 'Smith', 'en', '2026-01-06 14:00:00', '2026-01-08 12:00:00', 'business'),
('303', 'Marie', 'Dubois', 'fr', '2026-01-04 16:00:00', '2026-01-10 10:00:00', 'leisure'),
('405', 'David', 'Johnson', 'en', '2026-01-06 13:00:00', '2026-01-07 11:00:00', 'business'),
('406', 'Emma', 'Tremblay', 'fr', '2026-01-07 15:00:00', '2026-01-12 11:00:00', 'leisure'),
('501', 'Michael', 'Brown', 'en', '2026-01-05 14:00:00', '2026-01-09 12:00:00', 'business'),
('502', 'Julie', 'Gagnon', 'fr', '2026-01-06 16:00:00', '2026-01-11 10:00:00', 'leisure'),
('503', 'Robert', 'Wilson', 'en', '2026-01-07 13:00:00', '2026-01-10 11:00:00', 'business');

-- Seed data: Commandes fictives
INSERT INTO orders (guest_id, service_id, quantity, total_price, status, ordered_at, completed_at) VALUES
(1, 1, 2, 50.00, 'completed', '2026-01-06 08:15:00', '2026-01-06 08:45:00'),
(1, 7, 1, 120.00, 'completed', '2026-01-06 14:30:00', '2026-01-06 15:30:00'),
(2, 2, 1, 12.00, 'completed', '2026-01-07 07:00:00', '2026-01-07 07:25:00'),
(2, 4, 1, 55.00, 'pending', '2026-01-07 19:00:00', NULL),
(3, 1, 2, 50.00, 'completed', '2026-01-05 08:30:00', '2026-01-05 09:00:00'),
(3, 11, 1, 150.00, 'completed', '2026-01-05 16:00:00', '2026-01-05 18:00:00'),
(4, 2, 1, 12.00, 'completed', '2026-01-07 06:45:00', '2026-01-07 07:10:00'),
(5, 1, 2, 50.00, 'pending', '2026-01-07 08:00:00', NULL),
(6, 4, 1, 55.00, 'completed', '2026-01-06 19:30:00', '2026-01-06 20:45:00'),
(6, 7, 1, 120.00, 'completed', '2026-01-06 15:00:00', '2026-01-06 16:00:00'),
(7, 1, 2, 50.00, 'completed', '2026-01-07 08:15:00', '2026-01-07 08:50:00'),
(8, 3, 1, 35.00, 'completed', '2026-01-07 12:30:00', '2026-01-07 13:15:00');

-- Seed data: Interactions fictives
INSERT INTO interactions (guest_id, service_id, action_type, interaction_time, time_of_day) VALUES
-- Guest 1 (Sophie)
(1, 1, 'view', '2026-01-06 08:10:00', 'morning'),
(1, 1, 'order', '2026-01-06 08:15:00', 'morning'),
(1, 7, 'view', '2026-01-06 14:25:00', 'afternoon'),
(1, 7, 'order', '2026-01-06 14:30:00', 'afternoon'),
(1, 12, 'view', '2026-01-06 10:00:00', 'morning'),
-- Guest 2 (John)
(2, 2, 'view', '2026-01-07 06:55:00', 'morning'),
(2, 2, 'order', '2026-01-07 07:00:00', 'morning'),
(2, 4, 'view', '2026-01-07 18:55:00', 'evening'),
(2, 4, 'order', '2026-01-07 19:00:00', 'evening'),
(2, 13, 'view', '2026-01-07 16:00:00', 'afternoon'),
-- Guest 3 (Marie)
(3, 1, 'view', '2026-01-05 08:25:00', 'morning'),
(3, 1, 'order', '2026-01-05 08:30:00', 'morning'),
(3, 11, 'view', '2026-01-05 15:50:00', 'afternoon'),
(3, 11, 'order', '2026-01-05 16:00:00', 'afternoon'),
(3, 18, 'view', '2026-01-05 20:00:00', 'evening'),
-- Plus d'interactions...
(4, 2, 'view', '2026-01-07 06:40:00', 'morning'),
(4, 2, 'order', '2026-01-07 06:45:00', 'morning'),
(5, 1, 'view', '2026-01-07 07:55:00', 'morning'),
(5, 1, 'order', '2026-01-07 08:00:00', 'morning'),
(6, 4, 'view', '2026-01-06 19:25:00', 'evening'),
(6, 4, 'order', '2026-01-06 19:30:00', 'evening'),
(6, 7, 'view', '2026-01-06 14:55:00', 'afternoon'),
(6, 7, 'order', '2026-01-06 15:00:00', 'afternoon'),
(7, 1, 'view', '2026-01-07 08:10:00', 'morning'),
(7, 1, 'order', '2026-01-07 08:15:00', 'morning'),
(8, 3, 'view', '2026-01-07 12:25:00', 'afternoon'),
(8, 3, 'order', '2026-01-07 12:30:00', 'afternoon');

-- Seed data: KPIs quotidiens
INSERT INTO daily_kpis (date, total_interactions, total_orders, total_revenue, avg_order_value, conversion_rate, top_service_id) VALUES
('2026-01-05', 8, 3, 320.00, 106.67, 37.5, 1),
('2026-01-06', 12, 5, 387.00, 77.40, 41.7, 7),
('2026-01-07', 15, 6, 264.00, 44.00, 40.0, 1);
