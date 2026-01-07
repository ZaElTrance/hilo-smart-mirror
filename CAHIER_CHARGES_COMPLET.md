# CAHIER DES CHARGES COMPLET
## HILO SMART MIRROR - DASHBOARD ADMINISTRATEUR
### Best Western Centre-Ville Montréal

---

## 📋 TABLE DES MATIÈRES

1. [Contexte et Objectifs](#contexte)
2. [Portée du Projet](#portée)
3. [Spécifications Techniques](#techniques)
4. [Identité Visuelle](#identité)
5. [Architecture et Structure](#architecture)
6. [Données Fictives](#données)
7. [Fonctionnalités Détaillées](#fonctionnalités)
8. [Machine Learning et Recommandations](#ml)
9. [Authentification et Sécurité](#sécurité)
10. [Livrables](#livrables)

---

## 1. CONTEXTE ET OBJECTIFS {#contexte}

### 1.1 Objectif Principal
Créer un **mockup fonctionnel** du dashboard administrateur pour le système Hilo Smart Mirror, destiné à une **présentation au comité d'évaluation** et à un **dossier de subvention**.

### 1.2 Cible
- **Client pilote**: Best Western Centre-Ville Montréal
- **Utilisateurs**: Directeurs d'hôtel, managers opérations, revenue managers
- **Usage**: Démonstration de la valeur ajoutée (ROI) et analytics comportementales

### 1.3 Contraintes
- ✅ Mockup fonctionnel uniquement (pas de IA/ML réelle)
- ✅ Données fictives réalistes
- ✅ Accessible via navigateur web
- ✅ Hébergement gratuit (GitHub Pages ou Cloudflare)
- ✅ Design conforme au branding Best Western
- ❌ Pas de backend réel (simulation frontend uniquement)
- ❌ Pas d'algorithmes IA développés (mockup des recommandations)

---

## 2. PORTÉE DU PROJET {#portée}

### 2.1 INCLUS ✅

#### 2.1.1 Dashboard Administrateur Complet
- Vue d'ensemble (KPIs)
- ROI & Revenus
- Analytics Clients
- Services Populaires
- Satisfaction Client
- Prédictions & Recommandations ML (mockup)
- Paramètres & Configuration
- Gestion des Utilisateurs
- **NOUVEAU**: Statut des Miroirs en Temps Réel

#### 2.1.2 Services Hôteliers (Best Western)
**À CONSERVER** (basé sur audit Best Western Centre-Ville Montréal):

**Restauration (Food & Beverage)**
- Restaurant sur site
- Bar/Bistro 1242
- Room Service
- Coffee/Tea Maker (in-room)

**Business Services**
- Business Center
- Meeting/Conference Rooms
- Banquet Facilities
- AV Equipment
- Copy/Print Services
- Fax Services

**Fitness & Wellness**
- Exercise Facility (6h00-22h00)
- Universal Gym
- Stationary Bike
- Treadmill

**Hotel Services**
- Wake-up Calls
- Housekeeping Requests
- Express Checkout
- Late Checkout
- Baggage Hold
- Courier/Mail Services
- Dry Cleaning
- 24h Front Desk

**Retail**
- Gift Shop/Newsstand
- Convenience Store
- Barber Shop (Chez George - Mar-Sam)

**Information**
- Wi-Fi Info
- Floor Plans (navigation interne uniquement)
- Hotel Info Browsing

#### 2.1.3 Fonctionnalités Interface Client (référence)
**Dashboard Principal**
- 15+ options visibles
- Navigation par grandes cartes cliquables
- Design moderne inspiré de HotelBearSpring

**Store/Marketplace**
- Catalogue produits (Gift Shop, Convenience Store, Barber)
- Panier d'achat interactif
- Checkout intégré
- Livraison en chambre

**Events Calendar**
- Liste événements quotidiens
- Réservations/Inscriptions
- Filtres par type
- Horaires dynamiques

**Room Controls**
- Contrôle Lumières (dimmer, scènes)
- Contrôle TV/Volume
- Thermostat (18-28°C)
- Rideaux/Stores
- Mode "Do Not Disturb"
- Demandes de Service (housekeeping, serviettes, maintenance)

**Alarm Clock**
- Alarmes simples
- **NOUVEAU**: Wake-up Call (appel de la réception)

**Floor Plans**
- Plans par étage
- Localisation services
- Navigation interne (pas Google Maps)

**Gestion Horaire Dynamique**
- Services visibles 24/7
- États: ACTIF (vert) ou GRISÉ (disponible plus tard)
- Messages: "Disponible de [heure] à [heure]"
- **Exemple**: Petit-déjeuner visible à 12h00 mais grisé (fermé à 11h00)

### 2.2 EXCLU ❌

#### Services NON présents chez Best Western
- Mobile Key / Digital Key
- ID Verification (scan passeport/ID)
- NFC Payments
- Géofencing
- Services Spa (massages, soins)
- Piscine
- Contrôles IoT automatiques
- Valet Parking
- Navette Aéroport
- QR Scanner (peut être ajouté plus tard)
- PDF Viewer complet (peut être ajouté plus tard)

---

## 3. SPÉCIFICATIONS TECHNIQUES {#techniques}

### 3.1 Stack Technologique

**Frontend**
- HTML5 / CSS3 / JavaScript ES6+
- Hono (framework web léger)
- Tailwind CSS (via CDN) pour le responsive
- Font Awesome Pro (icônes professionnelles)
- Chart.js (graphiques interactifs)

**Backend (Mockup)**
- Cloudflare Pages + Workers
- Cloudflare D1 Database (SQLite)
- Pas de vraie IA/ML (recommandations pré-écrites)

**Déploiement**
- GitHub Repository
- Cloudflare Pages (production)
- URL publique permanente

### 3.2 Architecture Technique

```
webapp/
├── src/
│   ├── index.tsx              # Point d'entrée Hono
│   ├── routes/
│   │   ├── admin.tsx          # Routes dashboard admin
│   │   ├── mirror.tsx         # Routes interface client (référence)
│   │   └── api.tsx            # API endpoints (mockup)
│   └── types/
│       └── bindings.ts        # TypeScript types
├── public/
│   ├── static/
│   │   ├── admin.js           # JavaScript dashboard admin
│   │   ├── admin.css          # Styles dashboard admin
│   │   ├── chart-config.js    # Configuration Chart.js
│   │   └── data/
│   │       ├── mirrors.json   # Données miroirs (150 unités)
│   │       ├── analytics.json # Données analytics
│   │       ├── users.json     # Utilisateurs admin
│   │       └── recommendations.json # Recommandations ML
│   └── assets/
│       └── logo-bestwestern.svg
├── migrations/
│   ├── 0001_initial_schema.sql
│   └── 0002_add_mirrors_table.sql
├── seed.sql
├── wrangler.jsonc
├── package.json
├── ecosystem.config.cjs
├── README.md
├── DEPLOYMENT_GUIDE.md
└── CAHIER_CHARGES_COMPLET.md (ce fichier)
```

### 3.3 Base de Données (D1 SQLite)

**Tables Principales**

```sql
-- Guests (Clients hôtel)
CREATE TABLE guests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_number TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  language TEXT DEFAULT 'FR',
  check_in DATETIME NOT NULL,
  check_out DATETIME NOT NULL,
  guest_type TEXT, -- business, leisure, family, corporate, senior
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Services
CREATE TABLE services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- food_beverage, business, fitness, hotel_services, retail, information
  description TEXT,
  price DECIMAL(10,2),
  icon TEXT,
  available_hours TEXT, -- Format: "09:00-22:00"
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Orders (Commandes)
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guest_id INTEGER NOT NULL,
  service_id INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  total_amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, confirmed, delivered, cancelled
  ordered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (guest_id) REFERENCES guests(id),
  FOREIGN KEY (service_id) REFERENCES services(id)
);

-- Interactions (Analytics)
CREATE TABLE interactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guest_id INTEGER NOT NULL,
  service_id INTEGER,
  interaction_type TEXT NOT NULL, -- view, click, order, checkout
  device_id TEXT, -- Identifiant miroir (ex: HILO-301)
  session_duration INTEGER, -- Durée en secondes
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (guest_id) REFERENCES guests(id),
  FOREIGN KEY (service_id) REFERENCES services(id)
);

-- NOUVEAU: Mirrors (Miroirs)
CREATE TABLE mirrors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  device_id TEXT UNIQUE NOT NULL, -- ex: HILO-301
  room_number TEXT NOT NULL,
  ip_address TEXT NOT NULL,
  status TEXT DEFAULT 'active', -- active, inactive, maintenance
  firmware_version TEXT DEFAULT '1.0.0',
  last_ping DATETIME DEFAULT CURRENT_TIMESTAMP,
  total_interactions INTEGER DEFAULT 0,
  total_revenue DECIMAL(10,2) DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- NOUVEAU: Admin Users (Utilisateurs internes)
CREATE TABLE admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL, -- MOCKUP: stocké en clair pour démo (admin/admin)
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL, -- super_admin, admin, manager, viewer
  position TEXT, -- Poste: Directeur Général, etc.
  status TEXT DEFAULT 'active', -- active, inactive
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 4. IDENTITÉ VISUELLE {#identité}

### 4.1 Charte Graphique Best Western

#### 4.1.1 Palette de Couleurs

```css
:root {
  /* Couleurs Principales Best Western */
  --bw-blue-primary: #003D7A;      /* Bleu foncé corporate */
  --bw-blue-secondary: #0078D4;    /* Bleu clair */
  --bw-gold: #FFB81C;              /* Or/Jaune accent */
  --bw-white: #FFFFFF;
  --bw-gray-dark: #333333;         /* Texte principal */
  --bw-gray-medium: #666666;       /* Texte secondaire */
  --bw-gray-light: #F5F5F5;        /* Fond clair */
  
  /* Couleurs Fonctionnelles */
  --success-green: #28A745;        /* Succès, actif */
  --warning-orange: #FFA500;       /* Attention, en attente */
  --danger-red: #DC3545;           /* Erreur, inactif */
  --info-blue: #17A2B8;            /* Information */
}
```

#### 4.1.2 Typographie

**Polices**
```css
font-family: Arial, Helvetica, sans-serif;
```

**Hiérarchie**
- **H1**: 32px, Arial Bold, `#003D7A`
- **H2**: 24px, Arial Bold, `#333333`
- **H3**: 18px, Arial Bold, `#666666`
- **Body**: 14px, Arial Regular, `#333333`
- **Small**: 12px, Arial Regular, `#666666`
- **Stats/Numbers**: 24-48px, Arial Black Bold

### 4.2 Icônes et Éléments Visuels

#### 4.2.1 Icônes (Font Awesome Pro)

**❌ INTERDIT**: Emojis, icônes cartoon, stickers

**✅ AUTORISÉ**: Icônes Font Awesome professionnelles

**Exemples**:
- 💰 Revenus: `<i class="fas fa-dollar-sign"></i>`
- 📊 Analytics: `<i class="fas fa-chart-line"></i>`
- 👥 Clients: `<i class="fas fa-users"></i>`
- 🏨 Services: `<i class="fas fa-concierge-bell"></i>`
- ⭐ Satisfaction: `<i class="fas fa-star"></i>`
- 🕒 Horaires: `<i class="fas fa-clock"></i>`
- ⚙️ Paramètres: `<i class="fas fa-cog"></i>`
- 📱 Miroirs: `<i class="fas fa-tablet-alt"></i>`
- 🔔 Notifications: `<i class="fas fa-bell"></i>`
- 📈 Prédictions: `<i class="fas fa-brain"></i>`

**Style**:
- Couleur: Bleu BW (`#003D7A`) ou Gris (`#666666`)
- Taille: 24px (interface) à 48px (KPI cards)
- Arrière-plan: Cercles subtils avec ombre légère
- Pas de couleurs vives

#### 4.2.2 Photos et Images

**Approche Choisie**: **OPTION C - Sans Photos**

- ✅ Formes géométriques abstraites (SVG)
- ✅ Dégradés bleu/or (`linear-gradient(135deg, #003D7A, #0078D4, #FFB81C)`)
- ✅ Icônes de grande taille pour illustrer
- ❌ Pas de photos d'hôtel (sauf logo Best Western)
- ❌ Pas de photos stock génériques

**Raison**: Dashboard analytique, focus sur les données.

#### 4.2.3 Graphiques (Chart.js)

**Palette Cohérente**
```javascript
const chartColors = {
  primary: '#003D7A',      // Bleu BW
  secondary: '#0078D4',    // Bleu clair
  accent: '#FFB81C',       // Or
  success: '#28A745',      // Vert
  warning: '#FFA500',      // Orange
  danger: '#DC3545',       // Rouge
  neutral: '#E0E0E0'       // Gris clair
};
```

**Configuration Globale**
```javascript
Chart.defaults.font.family = 'Arial, Helvetica, sans-serif';
Chart.defaults.font.size = 14;
Chart.defaults.color = '#333333';
Chart.defaults.responsive = true;
Chart.defaults.maintainAspectRatio = false;
```

**Types de Graphiques**
- **Line Charts**: Épaisseur ligne 3px, points 6px, dégradé fill
- **Bar Charts**: Coins arrondis 4px, ombre légère, espacement 8px
- **Pie/Donut Charts**: Segments espacés, labels externes
- **Gauges**: Style tachymètre moderne

### 4.3 Composants UI

#### 4.3.1 KPI Cards
```css
.kpi-card {
  background: white;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}

.kpi-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0,61,122,0.15);
}

.kpi-value {
  font-size: 48px;
  font-weight: bold;
  color: #003D7A;
  font-family: Arial Black, sans-serif;
}

.kpi-label {
  font-size: 14px;
  color: #666666;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.kpi-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.kpi-trend.positive { color: #28A745; }
.kpi-trend.negative { color: #DC3545; }
```

#### 4.3.2 Boutons
```css
.btn-primary {
  background: #003D7A;
  color: white;
  padding: 12px 24px;
  border-radius: 4px;
  border: none;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #0078D4;
  box-shadow: 0 4px 8px rgba(0,61,122,0.2);
}

.btn-secondary {
  background: white;
  color: #003D7A;
  border: 2px solid #003D7A;
}

.btn-success {
  background: #28A745;
  color: white;
}

.btn-warning {
  background: #FFA500;
  color: white;
}
```

#### 4.3.3 Tables
```css
.data-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.data-table thead {
  background: #F5F5F5;
  border-bottom: 2px solid #003D7A;
}

.data-table th {
  text-align: left;
  padding: 16px;
  font-weight: bold;
  color: #003D7A;
  font-size: 14px;
  text-transform: uppercase;
}

.data-table td {
  padding: 16px;
  border-bottom: 1px solid #E0E0E0;
  font-size: 14px;
  color: #333333;
}

.data-table tr:hover {
  background: #F9F9F9;
}
```

### 4.4 Logo et Branding

**Approche Choisie**: **OPTION C - Combinaison**

```html
<header class="dashboard-header">
  <div class="logo-container">
    <img src="/assets/logo-bestwestern.svg" alt="Best Western" height="40">
    <div class="divider"></div>
    <span class="powered-by">Powered by Hilo Analytics</span>
  </div>
  <div class="user-menu">
    <!-- User info -->
  </div>
</header>
```

### 4.5 Mise en Page (Layout)

#### Structure Dashboard
```
┌─────────────────────────────────────────────────────────┐
│  HEADER (80px)                                          │
│  Logo BW | Hilo Analytics         User Menu  Logout    │
├──────────────┬──────────────────────────────────────────┤
│              │                                          │
│  SIDEBAR     │  MAIN CONTENT                           │
│  (240px)     │  (Fluid)                                │
│              │                                          │
│  Navigation  │  ┌──────────────────────────────┐      │
│  - Overview  │  │  KPI Cards (4 colonnes)      │      │
│  - ROI       │  └──────────────────────────────┘      │
│  - Analytics │                                          │
│  - Services  │  ┌──────────────────────────────┐      │
│  - Mirrors   │  │  Graphiques Chart.js         │      │
│  - Users     │  └──────────────────────────────┘      │
│  - Settings  │                                          │
│              │  ┌──────────────────────────────┐      │
│              │  │  Tables de Données           │      │
│              │  └──────────────────────────────┘      │
│              │                                          │
└──────────────┴──────────────────────────────────────────┘
```

**Responsive**
- Desktop (>1024px): Sidebar fixe 240px
- Tablet (768-1024px): Sidebar 200px
- Mobile (<768px): Sidebar en hamburger menu

### 4.6 Animations et Interactions

**✅ Autorisé (subtil)**
- Transitions `0.3s ease`
- Hover lift (4px vers le haut)
- Fade-in pour les modals
- Smooth scroll

**❌ Interdit (agressif)**
- Animations bounce
- Rotations
- Parallax
- Effets 3D

---

## 5. ARCHITECTURE ET STRUCTURE {#architecture}

### 5.1 Navigation Dashboard Admin

**Menu Principal (Sidebar)**

```
┌─────────────────────────┐
│ 🏠 Vue d'ensemble       │  /admin/dashboard
├─────────────────────────┤
│ 💰 ROI & Revenus        │  /admin/roi
├─────────────────────────┤
│ 📊 Analytics Clients    │  /admin/analytics
├─────────────────────────┤
│ 🏨 Services Populaires  │  /admin/services
├─────────────────────────┤
│ ⭐ Satisfaction Client  │  /admin/satisfaction
├─────────────────────────┤
│ 🧠 Prédictions & ML     │  /admin/predictions
├─────────────────────────┤
│ 📱 Statut Miroirs       │  /admin/mirrors (NOUVEAU)
├─────────────────────────┤
│ 👥 Utilisateurs         │  /admin/users (NOUVEAU)
├─────────────────────────┤
│ ⚙️ Paramètres           │  /admin/settings
└─────────────────────────┘
```

### 5.2 Pages et URLs

**Pages Principales**

| URL | Description | Accès |
|-----|-------------|-------|
| `/admin` | Page Login | Public |
| `/admin/dashboard` | Vue d'ensemble | Admin+ |
| `/admin/roi` | ROI & Revenus détaillés | Admin+ |
| `/admin/analytics` | Segmentation clients | Admin+ |
| `/admin/services` | Performance services | Admin+ |
| `/admin/satisfaction` | Satisfaction & NPS | Admin+ |
| `/admin/predictions` | Recommandations ML | Admin+ |
| `/admin/mirrors` | Liste des miroirs | Admin+ |
| `/admin/mirror/:id` | Détail miroir (ex: `/admin/mirror/301`) | Admin+ |
| `/admin/users` | Gestion utilisateurs | Super Admin |
| `/admin/settings` | Configuration système | Super Admin |

**Pages Secondaires (Référence Interface Client)**

| URL | Description |
|-----|-------------|
| `/mirror/:room` | Interface miroir chambre (ex: `/mirror/301`) |
| `/api/guest/:room` | API données client (mockup) |
| `/api/services` | API liste services |
| `/api/orders` | API commandes |
| `/api/analytics` | API analytics |

---

## 6. DONNÉES FICTIVES {#données}

### 6.1 Scénario Choisi: **RÉALISTE CONSERVATEUR**

**Contexte Best Western Centre-Ville Montréal**
- **Période d'analyse**: 30 jours (1 mois)
- **Chambres équipées**: 150 miroirs Hilo
- **Taux d'utilisation**: 65% (97 chambres utilisent le miroir par jour)
- **Revenus moyens par chambre**: 18 CAD/jour
- **ROI Total (30 jours)**: ~52,000 CAD
- **Satisfaction moyenne**: 4.3/5
- **Interactions totales**: 2,910 (97 chambres × 30 jours)

### 6.2 Segmentation Clients (5 Personas)

| Persona | % Flux | Revenus/séjour | Satisfaction | Comportement Principal |
|---------|--------|----------------|--------------|------------------------|
| **Voyageur d'Affaires** | 35% | 12 CAD | 4.2/5 | Business Center, Express Checkout, Gym |
| **Touriste Loisir** | 30% | 24 CAD | 4.5/5 | Restaurant, Bar, Events, Store |
| **Famille** | 15% | 28 CAD | 4.6/5 | Room Service, Store, Floor Plans |
| **Corporate/Groupe** | 10% | 15 CAD | 4.0/5 | Meeting Facilities, Catering, Bulk |
| **Senior/Retraité** | 10% | 8 CAD | 4.1/5 | Services basiques, Wake-up Calls |

### 6.3 Services et Catégories

**19 Services Trackés (6 Catégories)**

#### Catégorie 1: Food & Beverage (6 services)
```json
[
  {
    "id": 1,
    "name": "Restaurant On-Site",
    "category": "food_beverage",
    "price": 25.00,
    "available_hours": "07:00-22:00",
    "icon": "utensils"
  },
  {
    "id": 2,
    "name": "Bar/Bistro 1242",
    "category": "food_beverage",
    "price": 12.00,
    "available_hours": "11:00-23:00",
    "icon": "cocktail"
  },
  {
    "id": 3,
    "name": "Room Service - Breakfast",
    "category": "food_beverage",
    "price": 18.00,
    "available_hours": "06:00-11:00",
    "icon": "coffee"
  },
  {
    "id": 4,
    "name": "Room Service - Lunch",
    "category": "food_beverage",
    "price": 22.00,
    "available_hours": "11:30-14:30",
    "icon": "burger"
  },
  {
    "id": 5,
    "name": "Room Service - Dinner",
    "category": "food_beverage",
    "price": 28.00,
    "available_hours": "18:00-22:00",
    "icon": "pizza-slice"
  },
  {
    "id": 6,
    "name": "Coffee/Tea Maker (In-Room)",
    "category": "food_beverage",
    "price": 0.00,
    "available_hours": "24/7",
    "icon": "mug-hot"
  }
]
```

#### Catégorie 2: Business Services (4 services)
```json
[
  {
    "id": 7,
    "name": "Business Center",
    "category": "business",
    "price": 0.00,
    "available_hours": "00:00-24:00",
    "icon": "laptop"
  },
  {
    "id": 8,
    "name": "Meeting/Conference Rooms",
    "category": "business",
    "price": 150.00,
    "available_hours": "08:00-18:00",
    "icon": "users"
  },
  {
    "id": 9,
    "name": "Copy/Print Services",
    "category": "business",
    "price": 5.00,
    "available_hours": "00:00-24:00",
    "icon": "print"
  },
  {
    "id": 10,
    "name": "Fax Services",
    "category": "business",
    "price": 3.00,
    "available_hours": "00:00-24:00",
    "icon": "fax"
  }
]
```

#### Catégorie 3: Fitness & Wellness (3 services)
```json
[
  {
    "id": 11,
    "name": "Exercise Facility",
    "category": "fitness",
    "price": 0.00,
    "available_hours": "06:00-22:00",
    "icon": "dumbbell"
  },
  {
    "id": 12,
    "name": "Gym Equipment Reservation",
    "category": "fitness",
    "price": 0.00,
    "available_hours": "06:00-22:00",
    "icon": "heartbeat"
  },
  {
    "id": 13,
    "name": "Barber Shop (Chez George)",
    "category": "fitness",
    "price": 35.00,
    "available_hours": "09:00-17:00", // Mar-Sam
    "icon": "cut"
  }
]
```

#### Catégorie 4: Hotel Services (3 services)
```json
[
  {
    "id": 14,
    "name": "Wake-up Call",
    "category": "hotel_services",
    "price": 0.00,
    "available_hours": "00:00-24:00",
    "icon": "bell"
  },
  {
    "id": 15,
    "name": "Housekeeping Request",
    "category": "hotel_services",
    "price": 0.00,
    "available_hours": "08:00-17:00",
    "icon": "broom"
  },
  {
    "id": 16,
    "name": "Express Checkout",
    "category": "hotel_services",
    "price": 0.00,
    "available_hours": "00:00-24:00",
    "icon": "check-circle"
  }
]
```

#### Catégorie 5: Retail (2 services)
```json
[
  {
    "id": 17,
    "name": "Gift Shop/Newsstand",
    "category": "retail",
    "price": 15.00,
    "available_hours": "08:00-20:00",
    "icon": "gift"
  },
  {
    "id": 18,
    "name": "Convenience Store",
    "category": "retail",
    "price": 10.00,
    "available_hours": "00:00-24:00",
    "icon": "store"
  }
]
```

#### Catégorie 6: Information (1 service)
```json
[
  {
    "id": 19,
    "name": "Hotel Info & Floor Plans",
    "category": "information",
    "price": 0.00,
    "available_hours": "00:00-24:00",
    "icon": "info-circle"
  }
]
```

### 6.4 Données Miroirs (150 unités)

**Exemple de 10 miroirs**

```json
[
  {
    "id": 1,
    "device_id": "HILO-301",
    "room_number": "301",
    "ip_address": "192.168.1.101",
    "status": "active",
    "total_interactions": 47,
    "total_revenue": 342.00,
    "avg_session_duration": 154, // secondes
    "last_used": "2026-01-07 09:23:45"
  },
  {
    "id": 2,
    "device_id": "HILO-302",
    "room_number": "302",
    "ip_address": "192.168.1.102",
    "status": "active",
    "total_interactions": 38,
    "total_revenue": 276.00,
    "avg_session_duration": 142,
    "last_used": "2026-01-07 08:15:22"
  },
  {
    "id": 3,
    "device_id": "HILO-303",
    "room_number": "303",
    "ip_address": "192.168.1.103",
    "status": "inactive",
    "total_interactions": 0,
    "total_revenue": 0.00,
    "avg_session_duration": 0,
    "last_used": null
  },
  // ... jusqu'à 150 miroirs
]
```

**Distribution des Statuts**
- **Active** (🟢): 97 miroirs (65%)
- **Inactive** (⚪): 50 miroirs (33%)
- **Maintenance** (🟠): 3 miroirs (2%)

### 6.5 Données Utilisateurs Admin (8 employés)

```json
[
  {
    "id": 1,
    "username": "admin",
    "password": "admin",
    "full_name": "Marie Leblanc",
    "email": "m.leblanc@bestwestern.com",
    "role": "super_admin",
    "position": "Directrice Générale",
    "status": "active"
  },
  {
    "id": 2,
    "username": "jdupont",
    "password": "demo123",
    "full_name": "Jean Dupont",
    "email": "j.dupont@bestwestern.com",
    "role": "admin",
    "position": "Directeur Opérations",
    "status": "active"
  },
  {
    "id": 3,
    "username": "smartin",
    "password": "demo123",
    "full_name": "Sophie Martin",
    "email": "s.martin@bestwestern.com",
    "role": "manager",
    "position": "Manager Front Desk",
    "status": "active"
  },
  {
    "id": 4,
    "username": "pgagnon",
    "password": "demo123",
    "full_name": "Pierre Gagnon",
    "email": "p.gagnon@bestwestern.com",
    "role": "admin",
    "position": "Chef Concierge",
    "status": "active"
  },
  {
    "id": 5,
    "username": "iroy",
    "password": "demo123",
    "full_name": "Isabelle Roy",
    "email": "i.roy@bestwestern.com",
    "role": "manager",
    "position": "Responsable Housekeeping",
    "status": "active"
  },
  {
    "id": 6,
    "username": "mtremblay",
    "password": "demo123",
    "full_name": "Marc Tremblay",
    "email": "m.tremblay@bestwestern.com",
    "role": "admin",
    "position": "IT Manager",
    "status": "active"
  },
  {
    "id": 7,
    "username": "jfortin",
    "password": "demo123",
    "full_name": "Julie Fortin",
    "email": "j.fortin@bestwestern.com",
    "role": "manager",
    "position": "Marketing Manager",
    "status": "inactive"
  },
  {
    "id": 8,
    "username": "fcote",
    "password": "demo123",
    "full_name": "François Côté",
    "email": "f.cote@bestwestern.com",
    "role": "manager",
    "position": "Revenue Manager",
    "status": "active"
  }
]
```

**Niveaux d'Accès (Rôles)**
- **Super Admin** (ex: Marie Leblanc): Accès total, gestion utilisateurs
- **Admin** (ex: Jean, Pierre, Marc): Accès complet dashboard, pas de gestion utilisateurs
- **Manager** (ex: Sophie, Isabelle, François): Accès lecture seule
- **Viewer** (ex: Julie - inactive): Consultation uniquement

---

## 7. FONCTIONNALITÉS DÉTAILLÉES {#fonctionnalités}

### 7.1 PAGE 1: VUE D'ENSEMBLE (Overview Dashboard)

**URL**: `/admin/dashboard`

**Layout**:
```
┌─────────────────────────────────────────────────────────┐
│  Filtres: [Aujourd'hui] [7 jours] [30 jours] [Custom]  │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐      │
│  │  KPI 1      │ │  KPI 2      │ │  KPI 3      │      │
│  │  Revenus    │ │ Utilisation │ │ Commandes   │      │
│  │  52,000 $   │ │    65%      │ │    2,910    │      │
│  │  ↑ +12%     │ │  ↑ +5%      │ │  ↑ +8%      │      │
│  └─────────────┘ └─────────────┘ └─────────────┘      │
│                                                          │
│  ┌─────────────┐ ┌──────────────────────────────────┐ │
│  │  KPI 4      │ │  Line Chart: Revenus 30 jours    │ │
│  │ Satisfaction│ │  (Chart.js)                      │ │
│  │    4.3/5    │ │                                   │ │
│  │  ↑ +0.2     │ │                                   │ │
│  └─────────────┘ └──────────────────────────────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Donut Chart: Revenus par Catégorie             │  │
│  │  - Food & Beverage: 42%                          │  │
│  │  - Business: 18%                                 │  │
│  │  - Fitness: 8%                                   │  │
│  │  - Hotel Services: 15%                           │  │
│  │  - Retail: 12%                                   │  │
│  │  - Information: 5%                               │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  🆕 STATUT DES MIROIRS (Temps Réel)             │  │
│  │  - Actifs: 97/150 (65%) 🟢                      │  │
│  │  - Inactifs: 50/150 (33%) ⚪                     │  │
│  │  - Maintenance: 3/150 (2%) 🟠                    │  │
│  │  [Voir tous les miroirs →]                       │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

**KPIs Principaux**

1. **Revenus Totaux**
   - Valeur: **52,000 CAD**
   - Tendance: ↑ +12% vs période précédente
   - Calcul: 150 chambres × 65% utilisation × 18 CAD/jour × 30 jours

2. **Taux d'Utilisation**
   - Valeur: **65%**
   - Tendance: ↑ +5%
   - Calcul: 97 chambres actives / 150 chambres totales

3. **Commandes Totales**
   - Valeur: **2,910**
   - Tendance: ↑ +8%
   - Calcul: 97 chambres × 30 jours

4. **Satisfaction Moyenne**
   - Valeur: **4.3/5**
   - Tendance: ↑ +0.2
   - Basé sur les interactions

**🆕 Carte "Statut des Miroirs"**

Affiche en temps réel:
- Nombre de miroirs actifs (🟢 Vert)
- Nombre de miroirs inactifs (⚪ Gris)
- Nombre de miroirs en maintenance (🟠 Orange)
- Bouton "Voir tous les miroirs" → `/admin/mirrors`

### 7.2 PAGE 2: ROI & REVENUS

**URL**: `/admin/roi`

**Visualisations**:

1. **Bar Chart: Revenus par Catégorie**
   ```
   Food & Beverage:    21,840 CAD (42%)
   Business Services:   9,360 CAD (18%)
   Fitness & Wellness:  4,160 CAD (8%)
   Hotel Services:      7,800 CAD (15%)
   Retail:              6,240 CAD (12%)
   Information:         2,600 CAD (5%)
   ```

2. **Area Chart: Évolution des Revenus (30 jours)**
   - Courbe progressive jour par jour
   - Moyenne mobile 7 jours

3. **Comparaison Avant/Après Hilo**
   ```
   AVANT (sans miroir):     38,000 CAD/mois
   APRÈS (avec miroir):     52,000 CAD/mois
   Différence:             +14,000 CAD/mois (+36.8%)
   ROI Miroirs:             +36.8%
   ```

4. **Jauge ROI**
   - Visualisation tachymètre
   - Valeur: 36.8%
   - Couleur: Vert (success)

### 7.3 PAGE 3: ANALYTICS CLIENTS

**URL**: `/admin/analytics`

**Visualisations**:

1. **Pie Chart: Répartition des 5 Personas**
   ```
   Voyageur d'Affaires:  35% (34 clients/jour)
   Touriste Loisir:      30% (29 clients/jour)
   Famille:              15% (15 clients/jour)
   Corporate/Groupe:     10% (10 clients/jour)
   Senior/Retraité:      10% (10 clients/jour)
   ```

2. **Stacked Bar Chart: Comportements par Persona**
   - Axe X: 5 Personas
   - Axe Y: Nombre d'interactions
   - Empilé par catégorie de service

3. **Heatmap: Utilisation par Heure/Jour**
   ```
   Axes:
   - X: Heures (00h-23h)
   - Y: Jours de la semaine (Lun-Dim)
   - Couleur: Intensité d'utilisation (bleu clair → bleu foncé)
   
   Patterns identifiés:
   - Pics: 7h-9h (petit-déjeuner), 12h-13h (lunch), 18h-20h (dîner)
   - Creux: 2h-6h, 14h-17h
   - Jours: Vendredis/Samedis plus actifs
   ```

4. **Table: Top 10 Clients (Revenus)**
   ```
   Chambre | Persona        | Interactions | Revenus  | Durée Séjour
   --------|----------------|--------------|----------|-------------
   405     | Famille        | 38           | 456 CAD  | 5 jours
   301     | Touriste       | 47           | 342 CAD  | 4 jours
   512     | Touriste       | 41           | 318 CAD  | 3 jours
   ...
   ```

### 7.4 PAGE 4: SERVICES POPULAIRES

**URL**: `/admin/services`

**Visualisations**:

1. **Horizontal Bar Chart: Top 10 Services**
   ```
   1. Room Service - Dinner       284 commandes   7,952 CAD
   2. Bar/Bistro 1242              247 commandes   2,964 CAD
   3. Restaurant On-Site           198 commandes   4,950 CAD
   4. Room Service - Lunch         176 commandes   3,872 CAD
   5. Room Service - Breakfast     163 commandes   2,934 CAD
   6. Exercise Facility            142 utilisations   0 CAD
   7. Express Checkout             128 utilisations   0 CAD
   8. Gift Shop/Newsstand          97 achats       1,455 CAD
   9. Meeting Rooms                48 réservations 7,200 CAD
   10. Housekeeping Request        112 demandes       0 CAD
   ```

2. **Trend Lines: Services en Croissance vs Déclin**
   - En croissance (↑): Bar/Bistro (+18%), Gift Shop (+12%)
   - Stables (→): Restaurant, Room Service
   - En déclin (↓): Business Center (-5%)

3. **Timeline: Pics d'Utilisation (24h)**
   ```
   6h00-11h00:  Breakfast (peak: 8h00)
   11h30-14h30: Lunch (peak: 12h30)
   18h00-22h00: Dinner (peak: 19h00)
   17h00-19h00: Bar/Bistro Happy Hour (peak vendredi)
   ```

4. **Table: Services Sous-Performants**
   ```
   Service                 | Utilisations | Raison
   ------------------------|--------------|------------------
   Barber Shop             | 8/mois       | Horaires limités
   Business Center         | 23/mois      | Concurrence Wi-Fi
   Copy/Print Services     | 12/mois      | Usage obsolète
   ```

### 7.5 PAGE 5: SATISFACTION CLIENT

**URL**: `/admin/satisfaction`

**Visualisations**:

1. **Rating Stars: Score Global**
   ```
   ★★★★☆ 4.3/5
   
   Basé sur 2,910 interactions
   ```

2. **Bar Chart: Satisfaction par Service**
   ```
   Room Service - Dinner:     4.7/5 ⭐⭐⭐⭐⭐
   Bar/Bistro 1242:           4.6/5 ⭐⭐⭐⭐⭐
   Restaurant On-Site:        4.5/5 ⭐⭐⭐⭐☆
   Exercise Facility:         4.4/5 ⭐⭐⭐⭐☆
   Housekeeping Request:      4.2/5 ⭐⭐⭐⭐☆
   Express Checkout:          4.1/5 ⭐⭐⭐⭐☆
   Business Center:           3.8/5 ⭐⭐⭐☆☆
   Copy/Print Services:       3.5/5 ⭐⭐⭐☆☆
   ```

3. **NPS Gauge (Net Promoter Score)**
   ```
   Score: 68 (Bon)
   
   Promoteurs (9-10):   45%
   Passifs (7-8):       35%
   Détracteurs (0-6):   20%
   ```

4. **Table: Commentaires Fictifs (Derniers 10)**
   ```
   Chambre | Persona    | Note | Commentaire
   --------|------------|------|------------------------------------
   301     | Touriste   | 5/5  | "Miroir très pratique, menus clairs"
   405     | Famille    | 5/5  | "Enfants adorent, commandes faciles"
   512     | Affaires   | 4/5  | "Business Center pourrait être amélioré"
   ...
   ```

### 7.6 PAGE 6: PRÉDICTIONS & RECOMMANDATIONS ML

**URL**: `/admin/predictions`

**⚠️ NOTE IMPORTANTE**: Toutes les recommandations sont **mockup** (pré-écrites). Pas de vraie IA/ML.

**Structure de la Page**:

```
┌─────────────────────────────────────────────────────────┐
│  Filtres: [Type] [Période]                              │
├─────────────────────────────────────────────────────────┤
│  🔥 OPPORTUNITÉS IDENTIFIÉES (8)                        │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 1: OPPORTUNITÉ TEMPORELLE                  │  │
│  │  ────────────────────────────────────────────── │  │
│  │  📊 Happy Hour 5@7 - Vendredis Soirs             │  │
│  │                                                   │  │
│  │  📈 Données:                                      │  │
│  │     - 47 commandes sur 8 vendredis               │  │
│  │     - Revenus: 2,340 CAD                         │  │
│  │     - Moyenne: 292 CAD/vendredi                  │  │
│  │     - Taux de conversion: 68%                    │  │
│  │                                                   │  │
│  │  💡 Recommandations:                             │  │
│  │     1. Étendre aux jeudis soirs                  │  │
│  │     2. Promouvoir sur réseaux sociaux            │  │
│  │     3. Offre spéciale "2 pour 1" 17h-19h         │  │
│  │                                                   │  │
│  │  💰 Potentiel: +1,200 CAD/mois                   │  │
│  │  🎯 Impact: Élevé                                │  │
│  │  ⏱️ Effort: Faible                               │  │
│  │                                                   │  │
│  │  [Appliquer] [Ignorer]                           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 2: OPTIMISATION MENU                       │  │
│  │  ────────────────────────────────────────────── │  │
│  │  🍽️ Saumon Grillé (Star Performer)              │  │
│  │                                                   │  │
│  │  📈 Performance:                                  │  │
│  │     - 32 commandes/mois                          │  │
│  │     - Note: 4.8/5 ⭐⭐⭐⭐⭐                        │  │
│  │     - Marge: 45%                                 │  │
│  │     - Popularité: #3                             │  │
│  │                                                   │  │
│  │  💡 Recommandations:                             │  │
│  │     1. Mettre en vedette sur le menu             │  │
│  │     2. Créer une promo "Saumon du Chef"          │  │
│  │     3. Suggérer au dîner (18h-20h)               │  │
│  │                                                   │  │
│  │  💰 Impact estimé: +15% revenus F&B              │  │
│  │                                                   │  │
│  │  [Appliquer] [Ignorer]                           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 2: OPTIMISATION MENU (Sous-Performant)    │  │
│  │  ────────────────────────────────────────────── │  │
│  │  🍗 Poulet Rôti (Sous-Performant)                │  │
│  │                                                   │  │
│  │  📉 Performance:                                  │  │
│  │     - 3 commandes/mois                           │  │
│  │     - Note: 3.2/5 ⭐⭐⭐☆☆                        │  │
│  │     - Marge: 35%                                 │  │
│  │     - Popularité: #18                            │  │
│  │                                                   │  │
│  │  💡 Recommandations:                             │  │
│  │     1. Réviser la recette                        │  │
│  │     2. Réduire le prix de 15%                    │  │
│  │     3. OU Retirer du menu                        │  │
│  │                                                   │  │
│  │  💰 Impact: Libérer inventaire pour plats stars  │  │
│  │                                                   │  │
│  │  [Appliquer] [Ignorer]                           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 3: SERVICE SOUS-UTILISÉ                    │  │
│  │  ────────────────────────────────────────────── │  │
│  │  💪 Gym/Exercise Facility                        │  │
│  │                                                   │  │
│  │  📊 Données:                                      │  │
│  │     - Utilisation: 12% (18/150 clients)          │  │
│  │     - Pics: 6h-8h (matinée)                      │  │
│  │     - Creux: 14h-18h (après-midi)                │  │
│  │                                                   │  │
│  │  💡 Recommandations:                             │  │
│  │     1. Ajouter cours de Yoga à 17h00             │  │
│  │     2. Promo "Pause Fitness" midi (12h-14h)      │  │
│  │     3. Partenariats avec trainers locaux         │  │
│  │                                                   │  │
│  │  💰 Potentiel: +800 CAD/mois (cours payants)     │  │
│  │                                                   │  │
│  │  [Appliquer] [Ignorer]                           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 4: PATTERN OPÉRATIONNEL                    │  │
│  │  ────────────────────────────────────────────── │  │
│  │  🕒 Pic Room Service 20h-21h                     │  │
│  │                                                   │  │
│  │  📊 Analyse:                                      │  │
│  │     - 38% des commandes soirée en 1h             │  │
│  │     - Délai moyen: 45 minutes                    │  │
│  │     - Satisfaction: 3.8/5 (en baisse)            │  │
│  │                                                   │  │
│  │  💡 Recommandations:                             │  │
│  │     1. Augmenter staff 19h30-21h30               │  │
│  │     2. Pré-préparer plats populaires             │  │
│  │     3. Objectif: réduire délai à 30 min          │  │
│  │                                                   │  │
│  │  💰 Impact:                                       │  │
│  │     - Satisfaction: +0.5 points (4.3/5)          │  │
│  │     - Rétention clients: +8%                     │  │
│  │     - Coût: 400 CAD/mois (staff)                 │  │
│  │     - Gain: +1,200 CAD/mois (commandes +)        │  │
│  │                                                   │  │
│  │  [Appliquer] [Ignorer]                           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 5: SEGMENTATION REVENUE                    │  │
│  │  ────────────────────────────────────────────── │  │
│  │  👨‍💼 Voyageurs d'Affaires (Sous-Monétisés)       │  │
│  │                                                   │  │
│  │  📊 Données:                                      │  │
│  │     - 35% du flux clients                        │  │
│  │     - Revenus/séjour: 12 CAD                     │  │
│  │     - vs Touristes: 24 CAD/séjour                │  │
│  │                                                   │  │
│  │  💡 Recommandations:                             │  │
│  │     1. Package "Business Express" (20 CAD)       │  │
│  │        - Express Checkout                        │  │
│  │        - Breakfast to-go                         │  │
│  │        - Copy/Print gratuit                      │  │
│  │     2. Upsell via miroir (6h-9h)                 │  │
│  │     3. Partenariats avec entreprises locales     │  │
│  │                                                   │  │
│  │  💰 Objectif: Faire passer 12 → 18 CAD/séjour    │  │
│  │     Impact: +6,300 CAD/mois                      │  │
│  │                                                   │  │
│  │  [Appliquer] [Ignorer]                           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 6: ROI ACTION MARKETING                    │  │
│  │  ────────────────────────────────────────────── │  │
│  │  🎯 Promo "Spa Détente" (Décembre 2025)          │  │
│  │                                                   │  │
│  │  📊 Résultats:                                    │  │
│  │     - Offre: 20% de rabais sur services spa      │  │
│  │     - Durée: 15 jours                            │  │
│  │     - Réservations: 47 (+145% vs normal)         │  │
│  │     - Revenus: 3,200 CAD vs 1,100 CAD (normal)   │  │
│  │     - ROI promo: 290%                            │  │
│  │                                                   │  │
│  │  💡 Recommandations:                             │  │
│  │     1. Répéter la promo mensuellement            │  │
│  │     2. Tester "Massage Duo" (couples)            │  │
│  │     3. Budget promo: 200 CAD/mois                │  │
│  │     4. Évaluer cannibalisation (ex: petit-déj)   │  │
│  │                                                   │  │
│  │  [Appliquer] [Ignorer]                           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 7: ALERTE PERFORMANCE                      │  │
│  │  ────────────────────────────────────────────── │  │
│  │  ⚠️ Business Center - Utilisation en Baisse      │  │
│  │                                                   │  │
│  │  📉 Tendance:                                     │  │
│  │     - -5% sur 30 jours                           │  │
│  │     - 23 utilisations/mois (vs 32 le mois dernier)│  │
│  │     - Raison probable: Wi-Fi gratuit en chambre  │  │
│  │                                                   │  │
│  │  💡 Actions Possibles:                           │  │
│  │     1. Repositionner comme "Espace Collaboratif" │  │
│  │     2. Ajouter écrans de conférence              │  │
│  │     3. Offrir café/snacks gratuits               │  │
│  │     4. OU Réduire l'espace et réaffecter         │  │
│  │                                                   │  │
│  │  [Analyser plus] [Ignorer]                       │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  TYPE 8: COMPARAISON CHAMBRES                    │  │
│  │  ────────────────────────────────────────────── │  │
│  │  🏆 Top 3 Chambres (Revenus)                     │  │
│  │                                                   │  │
│  │  1. Chambre 405 - 456 CAD - Famille              │  │
│  │     - Services utilisés: Room Service, Store     │  │
│  │     - Durée: 5 jours                             │  │
│  │                                                   │  │
│  │  2. Chambre 301 - 342 CAD - Touriste             │  │
│  │     - Services utilisés: Restaurant, Bar, Events │  │
│  │     - Durée: 4 jours                             │  │
│  │                                                   │  │
│  │  3. Chambre 512 - 318 CAD - Touriste             │  │
│  │     - Services utilisés: Bar, Gift Shop          │  │
│  │     - Durée: 3 jours                             │  │
│  │                                                   │  │
│  │  💡 Insight: Familles et Touristes = Top revenus │  │
│  │     Stratégie: Packages familiaux, promos loisir │  │
│  │                                                   │  │
│  │  [Voir détails]                                  │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

**8 Types de Recommandations ML (Mockup)**:

1. **Opportunités Temporelles** (ex: Happy Hour vendredis)
2. **Optimisation Menu** (ex: Saumon star, Poulet sous-performant)
3. **Services Sous-Utilisés** (ex: Gym 12% utilisation)
4. **Patterns Opérationnels** (ex: Pic Room Service 20h-21h)
5. **Segmentation Revenue** (ex: Voyageurs d'affaires sous-monétisés)
6. **ROI Actions Marketing** (ex: Promo Spa 290% ROI)
7. **Alertes Performance** (ex: Business Center -5%)
8. **Comparaisons Chambres** (ex: Top 3 chambres revenus)

**Filtres Disponibles**:
- Par type (1-8)
- Par période (7j, 30j, 90j)
- Par impact (Élevé, Moyen, Faible)
- Par effort (Faible, Moyen, Élevé)

### 7.7 PAGE 7: STATUT DES MIROIRS (NOUVEAU)

**URL**: `/admin/mirrors`

**Layout**:

```
┌─────────────────────────────────────────────────────────┐
│  🔍 Recherche: [Chambre / IP / Device ID]               │
│  Filtres: [Tous] [Actifs] [Inactifs] [Maintenance]      │
├─────────────────────────────────────────────────────────┤
│  📊 RÉSUMÉ GLOBAL                                        │
│  ┌───────────────┐ ┌───────────────┐ ┌───────────────┐│
│  │ 🟢 Actifs     │ │ ⚪ Inactifs   │ │ 🟠 Maintenance││
│  │    97/150     │ │    50/150     │ │     3/150     ││
│  │     65%       │ │     33%       │ │      2%       ││
│  └───────────────┘ └───────────────┘ └───────────────┘│
├─────────────────────────────────────────────────────────┤
│  📱 LISTE DES MIROIRS (Table)                           │
│                                                          │
│  ID | Nom Miroir | Chambre | IP            | Statut  | │
│  ---|------------|---------|---------------|---------|│
│  1  | HILO-301   | 301     | 192.168.1.101 | 🟢 Actif│ [Détails] │
│  2  | HILO-302   | 302     | 192.168.1.102 | 🟢 Actif│ [Détails] │
│  3  | HILO-303   | 303     | 192.168.1.103 | ⚪ Inact│ [Détails] │
│  4  | HILO-304   | 304     | 192.168.1.104 | 🟢 Actif│ [Détails] │
│  5  | HILO-305   | 305     | 192.168.1.105 | 🟠 Maint│ [Détails] │
│  ... (pagination: 150 lignes totales, 20 par page)      │
│                                                          │
│  [← Précédent] Page 1/8 [Suivant →]                    │
└─────────────────────────────────────────────────────────┘
```

**Colonnes Table**:
- **ID**: Numéro séquentiel
- **Nom Miroir**: Device ID (ex: HILO-301)
- **Chambre**: Numéro de chambre (ex: 301)
- **Adresse IP**: IP locale (ex: 192.168.1.101)
- **Statut**: Icône + label
  - 🟢 Actif (vert)
  - ⚪ Inactif (gris)
  - 🟠 Maintenance (orange)
- **Actions**: Bouton [Détails] → `/admin/mirror/:id`

**États des Miroirs**:
- **Actif** (🟢): Client dans la chambre, miroir utilisé récemment (<24h)
- **Inactif** (⚪): Chambre vide ou pas utilisé >24h
- **Maintenance** (🟠): Panne signalée, mise à jour firmware, etc.

### 7.8 PAGE 8: DÉTAILS MIROIR (NOUVEAU)

**URL**: `/admin/mirror/:id` (ex: `/admin/mirror/301`)

**Layout**:

```
┌─────────────────────────────────────────────────────────┐
│  ← Retour à la liste                                    │
├─────────────────────────────────────────────────────────┤
│  🖥️ HILO-301 | IP: 192.168.1.101 | 🟢 Actif             │
├─────────────────────────────────────────────────────────┤
│  📊 KPI CHAMBRE 301 (Filtre: [24h] [7j] [30j])          │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐      │
│  │Utilisations │ │  Revenus    │ │  Durée Moy. │      │
│  │   47 fois   │ │  342 CAD    │ │  2h 34min   │      │
│  └─────────────┘ └─────────────┘ └─────────────┘      │
│                                                          │
│  ┌─────────────┐                                        │
│  │Satisfaction │                                        │
│  │  ⭐ 4.5/5   │                                        │
│  └─────────────┘                                        │
├─────────────────────────────────────────────────────────┤
│  📈 GRAPHIQUES                                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Bar Chart: Revenus par Service (Ordre Décroiss)│  │
│  │  - Room Service: 12 fois - 180 CAD (52.6%)       │  │
│  │  - Bar/Bistro: 8 fois - 96 CAD (28.1%)           │  │
│  │  - Restaurant: 5 fois - 125 CAD (36.5%)          │  │
│  │  - Gift Shop: 3 fois - 45 CAD (13.2%)            │  │
│  │  - Gym: 5 fois - 0 CAD (0%)                      │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Line Chart: Évolution Utilisation (30 jours)    │  │
│  │  (Courbe progressive jour par jour)              │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Donut Chart: Répartition Fonctionnalités        │  │
│  │  - Room Controls: 15 fois (32%)                  │  │
│  │  - Store: 10 fois (21%)                          │  │
│  │  - Events: 7 fois (15%)                          │  │
│  │  - Floor Plans: 5 fois (11%)                     │  │
│  │  - Alarm Clock: 10 fois (21%)                    │  │
│  └──────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│  🏆 TOP SERVICES UTILISÉS (Chambre 301)                 │
│  1. Room Service - 12 fois - 180 CAD (52.6%)            │
│  2. Bar/Bistro 1242 - 8 fois - 96 CAD (28.1%)           │
│  3. Gym - 5 fois - 0 CAD (0%)                           │
│  4. Restaurant - 5 fois - 125 CAD (36.5%)               │
│  5. Gift Shop - 3 fois - 45 CAD (13.2%)                 │
├─────────────────────────────────────────────────────────┤
│  🤖 PRÉDICTIONS IA (Mockup)                             │
│  • Prochain client probable: Famille                    │
│  • Revenus prévus: 28 CAD                               │
│  • Services suggérés: Room Service, Store               │
│  • Probabilité d'Upsell: 76%                            │
├─────────────────────────────────────────────────────────┤
│  💡 RECOMMANDATIONS                                     │
│  1. Promouvoir le Spa le matin (8h-10h)                 │
│  2. Ajouter photos aux menus du restaurant              │
│  3. Offre spéciale Bar 17h-19h (Happy Hour)             │
├─────────────────────────────────────────────────────────┤
│  👤 HISTORIQUE CLIENT ACTUEL                            │
│  Nom: Marc Tremblay (fictif)                            │
│  Check-in: 05 Jan 2026 15:00                            │
│  Check-out: 09 Jan 2026 11:00                           │
│  Persona: Touriste Loisir                               │
│  Interactions: 12 (dernières 24h)                       │
│  Dernière activité: Bar/Bistro - Il y a 2h              │
└─────────────────────────────────────────────────────────┘
```

**Sélecteur de Période**:
- Dernières 24h
- 7 jours
- 30 jours
- Personnalisé (date picker)

**Données Affichées**:
- **KPIs Chambre**: Utilisations, Revenus, Durée moyenne, Satisfaction
- **Graphiques**: Bar (revenus par service), Line (évolution), Donut (fonctionnalités)
- **Top Services**: Liste ordonnée par popularité/revenus
- **Prédictions IA**: Mockup (prochain client, revenus prévus, upsell)
- **Recommandations**: Actions concrètes pour cette chambre
- **Historique Client**: Données client actuel (fictif)

### 7.9 PAGE 9: GESTION DES UTILISATEURS (NOUVEAU)

**URL**: `/admin/users`

**Accès**: **Super Admin uniquement**

**Layout**:

```
┌─────────────────────────────────────────────────────────┐
│  🔍 Recherche: [Nom / Email / Poste]                    │
│  Filtres: [Tous] [Actifs] [Inactifs] | Rôle: [Tous]     │
│  [+ Ajouter Utilisateur]  [Exporter CSV]                │
├─────────────────────────────────────────────────────────┤
│  👥 UTILISATEURS INTERNES (8 employés)                  │
│                                                          │
│  ID | Nom              | Poste           | Rôle    | Statut | Actions │
│  ---|------------------|-----------------|---------|--------|---------|│
│  1  | Marie Leblanc    | Directrice      | S.Admin | 🟢 Act | [✏️][🗑️] │
│  2  | Jean Dupont      | Dir.Opérations  | Admin   | 🟢 Act | [✏️][🗑️] │
│  3  | Sophie Martin    | Manager Front   | Manager | 🟢 Act | [✏️][🗑️] │
│  4  | Pierre Gagnon    | Chef Concierge  | Admin   | 🟢 Act | [✏️][🗑️] │
│  5  | Isabelle Roy     | Resp.House.     | Manager | 🟢 Act | [✏️][🗑️] │
│  6  | Marc Tremblay    | IT Manager      | Admin   | 🟢 Act | [✏️][🗑️] │
│  7  | Julie Fortin     | Marketing Mgr   | Manager | 🟡 Ina | [✏️][🗑️] │
│  8  | François Côté    | Revenue Mgr     | Manager | 🟢 Act | [✏️][🗑️] │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Colonnes Table**:
- **ID**: Numéro séquentiel
- **Nom Complet**: Prénom + Nom
- **Poste**: Titre du poste dans l'hôtel
- **Rôle**: Niveau d'accès (Super Admin, Admin, Manager, Viewer)
- **Statut**: 🟢 Actif / 🟡 Inactif
- **Actions**: 
  - ✏️ Modifier
  - 🗑️ Supprimer

**Niveaux d'Accès (Rôles)**:

| Rôle | Accès Dashboard | Gestion Utilisateurs | Modifications Paramètres |
|------|----------------|----------------------|--------------------------|
| **Super Admin** | ✅ Complet | ✅ Oui | ✅ Oui |
| **Admin** | ✅ Complet | ❌ Non | ⚠️ Limité |
| **Manager** | ✅ Lecture seule | ❌ Non | ❌ Non |
| **Viewer** | ⚠️ Basique | ❌ Non | ❌ Non |

**Modal: Ajouter Utilisateur**

```
┌─────────────────────────────────────┐
│  ✚ AJOUTER UN UTILISATEUR           │
├─────────────────────────────────────┤
│  Nom complet*:                      │
│  [_____________________________]    │
│                                     │
│  Poste*:                            │
│  [_____________________________]    │
│                                     │
│  Email*:                            │
│  [_____________________________]    │
│                                     │
│  Rôle*:                             │
│  [▼ Sélectionner                 ]  │
│    - Super Admin                    │
│    - Admin                          │
│    - Manager                        │
│    - Viewer                         │
│                                     │
│  Mot de passe*:                     │
│  [_____________________________]    │
│                                     │
│  [Annuler]  [Créer Utilisateur]    │
└─────────────────────────────────────┘
```

**Données des 8 Employés Fictifs** (voir section 6.5)

### 7.10 PAGE 10: PARAMÈTRES & CONFIGURATION

**URL**: `/admin/settings`

**Accès**: **Super Admin uniquement**

**Layout**:

```
┌─────────────────────────────────────────────────────────┐
│  ⚙️ PARAMÈTRES DU SYSTÈME                               │
├─────────────────────────────────────────────────────────┤
│  📋 GESTION DES SERVICES                                │
│                                                          │
│  ID | Service              | Prix   | Horaires       | Actif | Actions │
│  ---|----------------------|--------|----------------|-------|---------|│
│  1  | Restaurant On-Site   | 25 CAD | 07:00-22:00    | ✅ Oui| [✏️]    │
│  2  | Bar/Bistro 1242      | 12 CAD | 11:00-23:00    | ✅ Oui| [✏️]    │
│  3  | Room Service Break.  | 18 CAD | 06:00-11:00    | ✅ Oui| [✏️]    │
│  ... (19 services)                                      │
│                                                          │
│  [+ Ajouter Service]                                    │
├─────────────────────────────────────────────────────────┤
│  🏨 CONFIGURATION HÔTEL                                 │
│  Nom:              [Best Western Centre-Ville Montréal] │
│  Nombre chambres:  [150]                                │
│  Adresse IP réseau:[192.168.1.0/24]                     │
│  Timezone:         [America/Montreal]                   │
│  Langue par défaut:[Français]                           │
│                                                          │
│  [Enregistrer]                                          │
├─────────────────────────────────────────────────────────┤
│  🔐 SÉCURITÉ                                            │
│  Session timeout:  [2 heures]                           │
│  Politique MDP:    [Fort (8+ chars, maj, min, chiffre)] │
│  2FA Activé:       [☐ Oui]                              │
│                                                          │
│  [Enregistrer]                                          │
├─────────────────────────────────────────────────────────┤
│  🎨 APPARENCE                                           │
│  Thème:            [○ Clair  ● Sombre]                  │
│  Langue UI:        [Français ▼]                         │
│                                                          │
│  [Enregistrer]                                          │
└─────────────────────────────────────────────────────────┘
```

**Sections**:
1. **Gestion des Services**: Table éditable des 19 services
2. **Configuration Hôtel**: Infos générales Best Western
3. **Sécurité**: Paramètres d'accès et sessions
4. **Apparence**: Thème et langue

---

## 8. MACHINE LEARNING ET RECOMMANDATIONS {#ml}

### 8.1 Philosophie du ML (Mockup)

**⚠️ IMPORTANT**: Toutes les recommandations ML sont **pré-écrites** (mockup). Il n'y a **aucun algorithme IA réel** développé.

**Objectif du ML**:
- Analyser les données historiques
- Identifier opportunités business
- Recommander des actions concrètes aux gestionnaires
- **PAS** de prédiction du prochain client individuel

**Ce que ce n'est PAS**:
- ❌ Prédire le type de client (famille, affaires, etc.)
- ❌ Upsell individuel automatique
- ❌ Algorithmes complexes d'apprentissage

**Ce que c'est**:
- ✅ Analyse des patterns historiques
- ✅ Recommandations business actionnables
- ✅ Suggestions d'optimisation chiffrées
- ✅ Alerts de performance

### 8.2 Les 8 Types de Recommandations ML

**TYPE 1: OPPORTUNITÉS TEMPORELLES**
```
Exemple: Happy Hour 5@7 - Vendredis

Données:
- 47 commandes sur 8 vendredis
- Revenus: 2,340 CAD
- Moyenne: 292 CAD/vendredi
- Taux de conversion: 68%

Recommandations:
1. Étendre aux jeudis soirs
2. Promouvoir sur réseaux sociaux
3. Offre spéciale "2 pour 1" 17h-19h

Potentiel: +1,200 CAD/mois
Impact: Élevé
Effort: Faible
```

**TYPE 2: OPTIMISATION MENU**
```
Exemple A: Saumon Grillé (Star Performer)

Performance:
- 32 commandes/mois
- Note: 4.8/5 ⭐⭐⭐⭐⭐
- Marge: 45%
- Popularité: #3

Recommandations:
1. Mettre en vedette sur le menu
2. Créer une promo "Saumon du Chef"
3. Suggérer au dîner (18h-20h)

Impact estimé: +15% revenus F&B

---

Exemple B: Poulet Rôti (Sous-Performant)

Performance:
- 3 commandes/mois
- Note: 3.2/5 ⭐⭐⭐☆☆
- Marge: 35%
- Popularité: #18

Recommandations:
1. Réviser la recette
2. Réduire le prix de 15%
3. OU Retirer du menu

Impact: Libérer inventaire pour plats stars
```

**TYPE 3: SERVICES SOUS-UTILISÉS**
```
Exemple: Gym/Exercise Facility

Données:
- Utilisation: 12% (18/150 clients)
- Pics: 6h-8h (matinée)
- Creux: 14h-18h (après-midi)

Recommandations:
1. Ajouter cours de Yoga à 17h00
2. Promo "Pause Fitness" midi (12h-14h)
3. Partenariats avec trainers locaux

Potentiel: +800 CAD/mois (cours payants)
```

**TYPE 4: PATTERNS OPÉRATIONNELS**
```
Exemple: Pic Room Service 20h-21h

Analyse:
- 38% des commandes soirée en 1h
- Délai moyen: 45 minutes
- Satisfaction: 3.8/5 (en baisse)

Recommandations:
1. Augmenter staff 19h30-21h30
2. Pré-préparer plats populaires
3. Objectif: réduire délai à 30 min

Impact:
- Satisfaction: +0.5 points (4.3/5)
- Rétention clients: +8%
- Coût: 400 CAD/mois (staff)
- Gain: +1,200 CAD/mois (commandes +)
```

**TYPE 5: SEGMENTATION REVENUE**
```
Exemple: Voyageurs d'Affaires (Sous-Monétisés)

Données:
- 35% du flux clients
- Revenus/séjour: 12 CAD
- vs Touristes: 24 CAD/séjour

Recommandations:
1. Package "Business Express" (20 CAD)
   - Express Checkout
   - Breakfast to-go
   - Copy/Print gratuit
2. Upsell via miroir (6h-9h)
3. Partenariats avec entreprises locales

Objectif: Faire passer 12 → 18 CAD/séjour
Impact: +6,300 CAD/mois
```

**TYPE 6: ROI ACTIONS MARKETING**
```
Exemple: Promo "Spa Détente" (Décembre 2025)

Résultats:
- Offre: 20% de rabais sur services spa
- Durée: 15 jours
- Réservations: 47 (+145% vs normal)
- Revenus: 3,200 CAD vs 1,100 CAD (normal)
- ROI promo: 290%

Recommandations:
1. Répéter la promo mensuellement
2. Tester "Massage Duo" (couples)
3. Budget promo: 200 CAD/mois
4. Évaluer cannibalisation (ex: petit-déj)
```

**TYPE 7: ALERTES PERFORMANCE**
```
Exemple: Business Center - Utilisation en Baisse

Tendance:
- -5% sur 30 jours
- 23 utilisations/mois (vs 32 le mois dernier)
- Raison probable: Wi-Fi gratuit en chambre

Actions Possibles:
1. Repositionner comme "Espace Collaboratif"
2. Ajouter écrans de conférence
3. Offrir café/snacks gratuits
4. OU Réduire l'espace et réaffecter
```

**TYPE 8: COMPARAISONS CHAMBRES**
```
Exemple: Top 3 Chambres (Revenus)

1. Chambre 405 - 456 CAD - Famille
   - Services utilisés: Room Service, Store
   - Durée: 5 jours

2. Chambre 301 - 342 CAD - Touriste
   - Services utilisés: Restaurant, Bar, Events
   - Durée: 4 jours

3. Chambre 512 - 318 CAD - Touriste
   - Services utilisés: Bar, Gift Shop
   - Durée: 3 jours

Insight: Familles et Touristes = Top revenus
Stratégie: Packages familiaux, promos loisir
```

### 8.3 Implémentation Technique (Mockup)

**Stockage des Recommandations**:
```json
// public/static/data/recommendations.json

{
  "recommendations": [
    {
      "id": 1,
      "type": "temporal_opportunity",
      "title": "Happy Hour 5@7 - Vendredis Soirs",
      "data": {
        "orders_count": 47,
        "revenue": 2340.00,
        "avg_revenue_per_event": 292.50,
        "conversion_rate": 68
      },
      "recommendations": [
        "Étendre aux jeudis soirs",
        "Promouvoir sur réseaux sociaux",
        "Offre spéciale \"2 pour 1\" 17h-19h"
      ],
      "potential_revenue": 1200.00,
      "impact": "high",
      "effort": "low",
      "priority": 1
    },
    {
      "id": 2,
      "type": "menu_optimization",
      "title": "Saumon Grillé (Star Performer)",
      "data": {
        "orders_count": 32,
        "rating": 4.8,
        "margin": 45,
        "popularity_rank": 3
      },
      "recommendations": [
        "Mettre en vedette sur le menu",
        "Créer une promo \"Saumon du Chef\"",
        "Suggérer au dîner (18h-20h)"
      ],
      "potential_revenue": null,
      "impact": "high",
      "effort": "low",
      "priority": 2
    },
    // ... 30+ recommandations
  ]
}
```

**Affichage dans l'UI**:
```javascript
// public/static/admin.js

async function loadRecommendations() {
  const response = await fetch('/static/data/recommendations.json');
  const data = await response.json();
  
  const container = document.getElementById('recommendations-container');
  
  data.recommendations.forEach(rec => {
    const card = createRecommendationCard(rec);
    container.appendChild(card);
  });
}

function createRecommendationCard(rec) {
  return `
    <div class="recommendation-card ${rec.type}">
      <div class="card-header">
        <h3>${rec.title}</h3>
        <span class="badge impact-${rec.impact}">${rec.impact.toUpperCase()}</span>
      </div>
      <div class="card-body">
        <div class="data-section">
          <h4>📊 Données:</h4>
          <ul>
            ${Object.entries(rec.data).map(([key, value]) => 
              `<li>${formatKey(key)}: ${formatValue(value)}</li>`
            ).join('')}
          </ul>
        </div>
        <div class="recommendations-section">
          <h4>💡 Recommandations:</h4>
          <ol>
            ${rec.recommendations.map(r => `<li>${r}</li>`).join('')}
          </ol>
        </div>
        ${rec.potential_revenue ? `
          <div class="potential">
            <strong>💰 Potentiel:</strong> +${rec.potential_revenue.toLocaleString()} CAD/mois
          </div>
        ` : ''}
      </div>
      <div class="card-actions">
        <button class="btn-primary">Appliquer</button>
        <button class="btn-secondary">Ignorer</button>
      </div>
    </div>
  `;
}
```

---

## 9. AUTHENTIFICATION ET SÉCURITÉ {#sécurité}

### 9.1 Page Login

**URL**: `/admin`

**Layout**:

```
┌─────────────────────────────────────┐
│                                     │
│       [Logo Best Western]           │
│                                     │
│     HILO SMART MIRROR               │
│     Dashboard Administrateur        │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Nom d'utilisateur:           │ │
│  │  [_______________________]    │ │
│  │                               │ │
│  │  Mot de passe:                │ │
│  │  [_______________________]    │ │
│  │                               │ │
│  │  [☐ Se souvenir de moi]       │ │
│  │                               │ │
│  │  [      Se connecter      ]   │ │
│  │                               │ │
│  │  Mot de passe oublié?         │ │
│  └───────────────────────────────┘ │
│                                     │
│  Pour démo: admin / admin           │
│                                     │
└─────────────────────────────────────┘
```

### 9.2 Credentials de Test

**Compte Super Admin**:
- **Username**: `admin`
- **Password**: `admin`
- **Rôle**: Super Admin
- **Accès**: Complet (toutes les pages)

**Autres Comptes (voir section 6.5)**:
- `jdupont` / `demo123` (Admin)
- `smartin` / `demo123` (Manager)
- etc.

### 9.3 Comportement de Sécurité (Mockup)

**Authentification**:
```javascript
// Mockup - Pas de vraie authentification backend

function login(username, password) {
  // Simulé: Vérifier dans users.json
  const users = loadUsersFromJSON();
  const user = users.find(u => 
    u.username === username && u.password === password
  );
  
  if (user) {
    // Succès
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = '/admin/dashboard';
  } else {
    // Échec
    showError('Identifiants invalides');
  }
}
```

**Protection des Pages**:
```javascript
// Middleware mockup

function requireAuth() {
  const user = sessionStorage.getItem('currentUser');
  if (!user) {
    window.location.href = '/admin'; // Redirect to login
    return false;
  }
  return true;
}

function requireSuperAdmin() {
  const user = JSON.parse(sessionStorage.getItem('currentUser'));
  if (user.role !== 'super_admin') {
    showError('Accès refusé: Super Admin requis');
    window.location.href = '/admin/dashboard';
    return false;
  }
  return true;
}
```

**Session Timeout**:
- **Durée**: 2 heures d'inactivité
- **Comportement**: Déconnexion automatique → redirect `/admin`
- **Avertissement**: Popup 5 minutes avant expiration

### 9.4 Niveaux d'Accès

| Page | Super Admin | Admin | Manager | Viewer |
|------|-------------|-------|---------|--------|
| Vue d'ensemble | ✅ | ✅ | ✅ | ✅ |
| ROI & Revenus | ✅ | ✅ | ✅ | ⚠️ Partiel |
| Analytics Clients | ✅ | ✅ | ✅ | ⚠️ Partiel |
| Services Populaires | ✅ | ✅ | ✅ | ✅ |
| Satisfaction Client | ✅ | ✅ | ✅ | ✅ |
| Prédictions ML | ✅ | ✅ | ⚠️ Lecture | ❌ |
| Statut Miroirs | ✅ | ✅ | ✅ | ⚠️ Partiel |
| Détails Miroir | ✅ | ✅ | ⚠️ Lecture | ❌ |
| Utilisateurs | ✅ | ❌ | ❌ | ❌ |
| Paramètres | ✅ | ❌ | ❌ | ❌ |

**Légende**:
- ✅ Accès complet
- ⚠️ Lecture seule / Partiel
- ❌ Pas d'accès

---

## 10. LIVRABLES {#livrables}

### 10.1 Livrables Principaux

**1. Application Web Fonctionnelle**
- Dashboard admin complet (9 pages)
- Interface client miroir (référence - 6 pages)
- Authentification mockup
- Base de données D1 avec données fictives
- Graphiques interactifs Chart.js

**2. Code Source**
- Projet Hono + TypeScript
- Structure `/home/user/webapp/`
- Code commenté en français
- Git repository initialisé

**3. Déploiement**
- **GitHub**: Repository public/privé
- **Cloudflare Pages**: URL publique permanente
  - Production: `https://<project-name>.pages.dev`
  - Exemple: `https://hilo-smart-mirror.pages.dev`
- **Sandbox**: URL temporaire (GetServiceUrl)

**4. Documentation**
- **README.md**: Overview, installation, URLs
- **DEPLOYMENT_GUIDE.md**: Guide déploiement GitHub/Cloudflare
- **CAHIER_CHARGES_COMPLET.md** (ce fichier): Spécifications complètes
- **LIVRAISON.md**: Checklist livrables
- **ANALYSE_HOTELBEAR_COMPLETE.md**: Analyse APK HotelBearSpring
- **LISTE_COMPLETE_MENUS_HOTELBEAR.md**: Liste fonctionnalités APK

**5. Assets**
- Logo Best Western (SVG)
- Icônes Font Awesome Pro
- Polices Arial/Helvetica (système)
- Fichiers JSON (données fictives)

### 10.2 Structure des Fichiers Finaux

```
webapp/
├── src/
│   ├── index.tsx                    # Point d'entrée Hono
│   ├── routes/
│   │   ├── admin.tsx                # Routes dashboard admin
│   │   ├── mirror.tsx               # Routes interface client
│   │   └── api.tsx                  # API mockup
│   └── types/
│       └── bindings.ts              # TypeScript types
├── public/
│   ├── static/
│   │   ├── admin.js                 # JavaScript dashboard admin
│   │   ├── admin.css                # Styles dashboard admin
│   │   ├── chart-config.js          # Configuration Chart.js
│   │   ├── mirror.js                # JavaScript interface client
│   │   ├── mirror.css               # Styles interface client
│   │   └── data/
│   │       ├── mirrors.json         # 150 miroirs
│   │       ├── analytics.json       # Analytics
│   │       ├── users.json           # 8 utilisateurs admin
│   │       ├── services.json        # 19 services
│   │       ├── orders.json          # Commandes fictives
│   │       └── recommendations.json # 30+ recommandations ML
│   └── assets/
│       └── logo-bestwestern.svg
├── migrations/
│   ├── 0001_initial_schema.sql
│   └── 0002_add_mirrors_table.sql
├── seed.sql
├── .gitignore
├── wrangler.jsonc
├── package.json
├── tsconfig.json
├── ecosystem.config.cjs
├── vite.config.ts
├── README.md
├── DEPLOYMENT_GUIDE.md
├── CAHIER_CHARGES_COMPLET.md (ce fichier)
├── LIVRAISON.md
├── ANALYSE_HOTELBEAR_COMPLETE.md
└── LISTE_COMPLETE_MENUS_HOTELBEAR.md
```

### 10.3 Critères d'Acceptation

**✅ Dashboard Admin**
- [ ] 9 pages fonctionnelles navigables
- [ ] 4 KPI cards avec icônes et tendances
- [ ] 10+ graphiques Chart.js interactifs
- [ ] Filtres de période (24h, 7j, 30j)
- [ ] Carte "Statut des Miroirs" en temps réel
- [ ] Page détail miroir avec KPIs et graphiques
- [ ] Gestion utilisateurs (8 employés fictifs)
- [ ] Login admin/admin fonctionnel
- [ ] Navigation sidebar responsive
- [ ] Design Best Western (couleurs #003D7A, #FFB81C)

**✅ Données Fictives**
- [ ] 150 miroirs (97 actifs, 50 inactifs, 3 maintenance)
- [ ] 8 utilisateurs admin avec rôles
- [ ] 19 services (6 catégories)
- [ ] 5 personas clients
- [ ] 30+ recommandations ML mockup
- [ ] 30 jours de données historiques
- [ ] ROI: 52,000 CAD, Satisfaction: 4.3/5

**✅ Interface Client (Référence)**
- [ ] 3 chambres exemples (301, 302, 405)
- [ ] Dashboard avec 15+ options
- [ ] Gestion horaire dynamique (actif/grisé)
- [ ] Store, Events, Room Controls, Alarm Clock
- [ ] Floor Plans navigation

**✅ Technique**
- [ ] Hono + TypeScript + Cloudflare Pages
- [ ] Base de données D1 SQLite
- [ ] Pas de dépendances Node.js incompatibles
- [ ] Responsive (desktop, tablet, mobile)
- [ ] Performance: Temps de chargement <3s
- [ ] Compatible Chrome, Firefox, Safari, Edge

**✅ Déploiement**
- [ ] Git repository initialisé avec .gitignore
- [ ] GitHub repository (public ou privé)
- [ ] Cloudflare Pages déployé avec URL publique
- [ ] README.md avec instructions
- [ ] DEPLOYMENT_GUIDE.md complet

**✅ Documentation**
- [ ] Cahier des charges complet (ce fichier)
- [ ] README.md projet
- [ ] Guide de déploiement
- [ ] Analyse APK HotelBear
- [ ] Liste fonctionnalités HotelBear
- [ ] Code commenté en français

### 10.4 Checklist Qualité

**Design**
- [ ] Charte Best Western respectée (#003D7A, #FFB81C)
- [ ] Typographie Arial/Helvetica
- [ ] Icônes Font Awesome professionnelles (pas d'emojis)
- [ ] Animations subtiles (0.3s ease)
- [ ] Ombres et bordures cohérentes
- [ ] Contraste WCAG AA

**UX**
- [ ] Navigation intuitive
- [ ] Feedback visuel sur actions (hover, click)
- [ ] Messages d'erreur clairs
- [ ] Loading states
- [ ] États vides (empty states)
- [ ] Tooltips explicatifs

**Performance**
- [ ] Images optimisées (SVG quand possible)
- [ ] CSS/JS minifiés en production
- [ ] Lazy loading graphiques Chart.js
- [ ] Cache navigateur activé
- [ ] Pas de requêtes bloquantes

**Accessibilité**
- [ ] Textes lisibles (14px+)
- [ ] Boutons cliquables (44x44px min)
- [ ] Icônes ≥24px
- [ ] Labels explicites
- [ ] Navigation clavier possible

---

## 11. ANNEXES

### 11.1 Références Externes

**Design**
- Best Western Branding: https://www.bestwestern.com/
- Font Awesome Icons: https://fontawesome.com/
- Tailwind CSS: https://tailwindcss.com/
- Chart.js: https://www.chartjs.org/

**Technique**
- Hono Framework: https://hono.dev/
- Cloudflare Pages: https://pages.cloudflare.com/
- Cloudflare D1: https://developers.cloudflare.com/d1/
- Wrangler CLI: https://developers.cloudflare.com/workers/wrangler/

**Inspiration**
- HotelBearSpring APK: Analyse complète (`ANALYSE_HOTELBEAR_COMPLETE.md`)
- Best Western Centre-Ville Montréal: https://www.bestwestern.com/

### 11.2 Glossaire

**Termes Techniques**
- **Mockup**: Maquette fonctionnelle (pas de backend réel)
- **D1**: Base de données SQLite distribuée de Cloudflare
- **Hono**: Framework web léger pour Cloudflare Workers
- **Chart.js**: Bibliothèque JavaScript pour graphiques
- **KPI**: Key Performance Indicator (indicateur clé de performance)
- **ROI**: Return On Investment (retour sur investissement)
- **NPS**: Net Promoter Score (score de recommandation client)

**Termes Métier**
- **Persona**: Profil type de client (ex: Voyageur d'Affaires)
- **Upsell**: Vente additionnelle (services supplémentaires)
- **Taux de conversion**: % de vues → commandes
- **Satisfaction**: Note moyenne client (ex: 4.3/5)
- **Cannibalisation**: Impact négatif d'une promo sur un autre service

### 11.3 Timeline Estimée

**Phase 1: Setup (1h)**
- Initialiser projet Hono
- Configurer D1 database
- Créer structure fichiers

**Phase 2: Dashboard Admin (4-6h)**
- Page 1: Vue d'ensemble (1h)
- Page 2: ROI & Revenus (1h)
- Page 3: Analytics Clients (1h)
- Page 4: Services Populaires (30min)
- Page 5: Satisfaction (30min)
- Page 6: Prédictions ML (1h)
- Page 7: Statut Miroirs (30min)
- Page 8: Détails Miroir (1h)
- Page 9: Gestion Utilisateurs (30min)

**Phase 3: Données Fictives (1h)**
- Générer 150 miroirs
- Créer 8 utilisateurs admin
- Populer analytics
- Créer 30+ recommandations ML

**Phase 4: Interface Client (2h)** *(référence)*
- Dashboard principal
- Store/Marketplace
- Events Calendar
- Room Controls
- Alarm Clock
- Floor Plans

**Phase 5: Tests & Déploiement (1h)**
- Tests locaux PM2
- Déploiement GitHub
- Déploiement Cloudflare Pages
- Validation URL publique

**Total Estimé**: **8-12 heures de développement**

---

## 12. VALIDATION FINALE

### 12.1 Questions de Validation

**Avant de commencer le développement, confirmer**:

1. ✅ **Design**: Charte Best Western (#003D7A, #FFB81C) validée?
2. ✅ **Données**: Scénario "Réaliste Conservateur" (52,000 CAD, 65% utilisation) validé?
3. ✅ **Personas**: 5 segments (Affaires, Touriste, Famille, Corporate, Senior) validés?
4. ✅ **Services**: 19 services (6 catégories) validés?
5. ✅ **ML**: 8 types de recommandations (mockup) validés?
6. ✅ **Miroirs**: Carte "Statut Miroirs" + page détail par miroir validés?
7. ✅ **Users**: Gestion 8 employés fictifs validée?
8. ✅ **Visuel**: Pas d'emojis, icônes Font Awesome uniquement, validé?
9. ✅ **Déploiement**: GitHub + Cloudflare Pages validés?
10. ✅ **Timeline**: 8-12h estimées validées?

### 12.2 Approbation pour Commencer

**Pour démarrer le développement, il faut**:
- ✅ Cahier des charges lu et approuvé par Zack
- ✅ Toutes les questions de validation répondues
- ✅ Aucune modification sans autorisation (règle établie)

**Réponse Attendue de Zack**:
- **Option A**: ✅ PARFAIT - Commence le développement (GO)
- **Option B**: ⚠️ PRESQUE - J'ai encore des précisions à apporter
- **Option C**: ❌ ATTENDS - Il faut revoir certaines sections

---

## 13. NOTES DE DÉVELOPPEMENT

### 13.1 Ordre d'Implémentation Recommandé

**Étape 1: Infrastructure**
1. Projet Hono + Cloudflare Pages
2. Base de données D1 (migrations)
3. Seed data (150 miroirs, 8 users, 19 services)
4. Git init + .gitignore

**Étape 2: Design System**
1. Variables CSS (couleurs Best Western)
2. Composants de base (buttons, cards, tables)
3. Layout dashboard (header, sidebar, main)
4. Typographie et icônes

**Étape 3: Pages Admin (Par Priorité)**
1. Login (`/admin`)
2. Vue d'ensemble (`/admin/dashboard`)
3. Statut Miroirs (`/admin/mirrors`)
4. Détails Miroir (`/admin/mirror/:id`)
5. ROI & Revenus (`/admin/roi`)
6. Services Populaires (`/admin/services`)
7. Analytics Clients (`/admin/analytics`)
8. Satisfaction (`/admin/satisfaction`)
9. Prédictions ML (`/admin/predictions`)
10. Gestion Users (`/admin/users`)
11. Paramètres (`/admin/settings`)

**Étape 4: Données Mockup**
1. JSON files (mirrors, users, services, analytics, recommendations)
2. Chart.js configurations
3. Fake API responses

**Étape 5: Interface Client (Référence)**
1. Dashboard principal
2. Store/Marketplace
3. Events Calendar
4. Room Controls
5. Alarm Clock
6. Floor Plans

**Étape 6: Tests & Déploiement**
1. Tests locaux PM2
2. Build production
3. GitHub push
4. Cloudflare Pages deploy
5. Validation URL publique

### 13.2 Points d'Attention

**⚠️ CRITICAL**:
- **Pas de vraie IA/ML**: Tout est mockup (recommandations pré-écrites)
- **Pas de backend réel**: Données en JSON statiques
- **Authentification mockup**: Pas de hash de passwords (démo seulement)
- **Design Best Western**: Respecter strictement la charte (#003D7A, #FFB81C)
- **Pas d'emojis**: Icônes Font Awesome uniquement

**⚠️ IMPORTANT**:
- Responsive (mobile, tablet, desktop)
- Performance (<3s chargement)
- Accessibilité WCAG AA
- Git commits réguliers
- Code commenté en français

**⚠️ NICE TO HAVE**:
- Animations subtiles (0.3s ease)
- Tooltips explicatifs
- Export CSV (tables)
- Dark mode (optionnel)

---

## 14. FIN DU CAHIER DES CHARGES

**Version**: 1.0  
**Date**: 2026-01-07  
**Auteur**: Assistant AI (avec validation Zack)  
**Statut**: ✅ COMPLET - En attente d'approbation

**Prochaine Étape**: Attendre la réponse de Zack pour commencer le développement.

**Options de Réponse**:
- **A) ✅ PARFAIT** - Commence le développement (GO)
- **B) ⚠️ PRESQUE** - J'ai encore des précisions à apporter
- **C) ❌ ATTENDS** - Il faut revoir certaines sections

---

**👉 Zack, choisis A, B ou C pour continuer.**
