import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  DB: D1Database;
}

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// ==================== API ROUTES ====================

// Get guest by room number
app.get('/api/guest/:room', async (c) => {
  const { DB } = c.env
  const room = c.req.param('room')
  
  try {
    const guest = await DB.prepare(`
      SELECT * FROM guests 
      WHERE room_number = ? 
      AND date(check_out) >= date('now')
      ORDER BY check_in DESC LIMIT 1
    `).bind(room).first()
    
    if (!guest) {
      return c.json({ error: 'Guest not found' }, 404)
    }
    
    return c.json(guest)
  } catch (error) {
    return c.json({ error: 'Database error' }, 500)
  }
})

// Get services by category and time
app.get('/api/services', async (c) => {
  const { DB } = c.env
  const category = c.req.query('category')
  const timeOfDay = c.req.query('time') // morning, afternoon, evening, night
  
  try {
    let query = `SELECT * FROM services WHERE is_active = 1`
    const params = []
    
    if (category && category !== 'all') {
      query += ` AND category = ?`
      params.push(category)
    }
    
    query += ` ORDER BY category, name_fr`
    
    const stmt = params.length > 0 
      ? DB.prepare(query).bind(...params)
      : DB.prepare(query)
    
    const { results } = await stmt.all()
    
    return c.json(results || [])
  } catch (error) {
    return c.json({ error: 'Database error' }, 500)
  }
})

// Create order
app.post('/api/orders', async (c) => {
  const { DB } = c.env
  const { guest_id, service_id, quantity, special_requests } = await c.req.json()
  
  try {
    // Get service price
    const service = await DB.prepare(`
      SELECT price FROM services WHERE id = ?
    `).bind(service_id).first()
    
    if (!service) {
      return c.json({ error: 'Service not found' }, 404)
    }
    
    const total_price = service.price * (quantity || 1)
    
    // Create order
    const result = await DB.prepare(`
      INSERT INTO orders (guest_id, service_id, quantity, total_price, status, special_requests)
      VALUES (?, ?, ?, ?, 'pending', ?)
    `).bind(guest_id, service_id, quantity || 1, total_price, special_requests || null).run()
    
    // Log interaction
    await DB.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, 'order', ?)
    `).bind(guest_id, service_id, getTimeOfDay()).run()
    
    return c.json({ 
      success: true, 
      order_id: result.meta.last_row_id,
      total_price 
    })
  } catch (error) {
    console.error('Order error:', error)
    return c.json({ error: 'Failed to create order' }, 500)
  }
})

// Log interaction
app.post('/api/interactions', async (c) => {
  const { DB } = c.env
  const { guest_id, service_id, action_type } = await c.req.json()
  
  try {
    await DB.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, ?, ?)
    `).bind(guest_id, service_id || null, action_type, getTimeOfDay()).run()
    
    return c.json({ success: true })
  } catch (error) {
    return c.json({ error: 'Failed to log interaction' }, 500)
  }
})

// ==================== ADMIN API ROUTES ====================

// Get admin dashboard stats
app.get('/api/admin/stats', async (c) => {
  const { DB } = c.env
  
  try {
    // Total interactions
    const interactions = await DB.prepare(`
      SELECT COUNT(*) as count FROM interactions
    `).first()
    
    // Total orders
    const orders = await DB.prepare(`
      SELECT COUNT(*) as count FROM orders
    `).first()
    
    // Total revenue
    const revenue = await DB.prepare(`
      SELECT SUM(total_price) as total FROM orders WHERE status IN ('completed', 'pending')
    `).first()
    
    // Conversion rate
    const conversionRate = interactions.count > 0 
      ? (orders.count / interactions.count * 100).toFixed(2)
      : 0
    
    // Average order value
    const avgOrderValue = orders.count > 0 
      ? (revenue.total / orders.count).toFixed(2)
      : 0
    
    return c.json({
      total_interactions: interactions.count || 0,
      total_orders: orders.count || 0,
      total_revenue: revenue.total || 0,
      conversion_rate: parseFloat(conversionRate),
      avg_order_value: parseFloat(avgOrderValue)
    })
  } catch (error) {
    console.error('Stats error:', error)
    return c.json({ error: 'Failed to fetch stats' }, 500)
  }
})

// Get top services
app.get('/api/admin/top-services', async (c) => {
  const { DB } = c.env
  
  try {
    const { results } = await DB.prepare(`
      SELECT 
        s.id,
        s.name_fr,
        s.category,
        s.price,
        COUNT(o.id) as order_count,
        SUM(o.total_price) as revenue
      FROM services s
      LEFT JOIN orders o ON s.id = o.service_id
      WHERE s.is_active = 1
      GROUP BY s.id
      ORDER BY order_count DESC, revenue DESC
      LIMIT 10
    `).all()
    
    return c.json(results || [])
  } catch (error) {
    return c.json({ error: 'Failed to fetch top services' }, 500)
  }
})

// Get orders by time of day
app.get('/api/admin/orders-by-time', async (c) => {
  const { DB } = c.env
  
  try {
    const { results } = await DB.prepare(`
      SELECT 
        time_of_day,
        COUNT(*) as count
      FROM interactions
      WHERE action_type = 'order'
      GROUP BY time_of_day
      ORDER BY 
        CASE time_of_day
          WHEN 'morning' THEN 1
          WHEN 'afternoon' THEN 2
          WHEN 'evening' THEN 3
          WHEN 'night' THEN 4
        END
    `).all()
    
    return c.json(results || [])
  } catch (error) {
    return c.json({ error: 'Failed to fetch orders by time' }, 500)
  }
})

// Get recent orders
app.get('/api/admin/recent-orders', async (c) => {
  const { DB } = c.env
  
  try {
    const { results } = await DB.prepare(`
      SELECT 
        o.id,
        o.ordered_at,
        o.total_price,
        o.status,
        g.room_number,
        g.first_name,
        g.last_name,
        s.name_fr as service_name
      FROM orders o
      JOIN guests g ON o.guest_id = g.id
      JOIN services s ON o.service_id = s.id
      ORDER BY o.ordered_at DESC
      LIMIT 20
    `).all()
    
    return c.json(results || [])
  } catch (error) {
    return c.json({ error: 'Failed to fetch recent orders' }, 500)
  }
})

// Get daily KPIs
app.get('/api/admin/daily-kpis', async (c) => {
  const { DB } = c.env
  
  try {
    const { results } = await DB.prepare(`
      SELECT * FROM daily_kpis
      ORDER BY date DESC
      LIMIT 30
    `).all()
    
    return c.json(results || [])
  } catch (error) {
    return c.json({ error: 'Failed to fetch daily KPIs' }, 500)
  }
})

// ==================== CLIENT INTERFACE ====================

app.get('/mirror/:room', (c) => {
  const room = c.req.param('room')
  
  return c.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hilo Smart Mirror - Chambre ${room}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <style>
          body { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            font-family: 'Inter', system-ui, sans-serif;
          }
          .glass {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          .service-card {
            transition: all 0.3s ease;
            cursor: pointer;
          }
          .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          }
        </style>
    </head>
    <body class="min-h-screen p-8">
        <div class="max-w-6xl mx-auto">
            <!-- Header -->
            <div class="glass rounded-3xl p-6 mb-6 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <h1 class="text-4xl font-bold mb-2">
                            <i class="fas fa-sparkles mr-3"></i>
                            Bienvenue <span id="guest-name"></span>
                        </h1>
                        <p class="text-lg opacity-90">
                            Chambre <span class="font-bold">${room}</span> • 
                            <span id="current-time"></span>
                        </p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm opacity-75">Check-out</p>
                        <p class="text-xl font-bold" id="checkout-date"></p>
                    </div>
                </div>
            </div>

            <!-- Category Filters -->
            <div class="glass rounded-2xl p-4 mb-6">
                <div class="flex gap-3 overflow-x-auto">
                    <button onclick="filterCategory('all')" class="category-btn bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold whitespace-nowrap">
                        <i class="fas fa-th-large mr-2"></i>Tous
                    </button>
                    <button onclick="filterCategory('food')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-utensils mr-2"></i>Restauration
                    </button>
                    <button onclick="filterCategory('wellness')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-spa mr-2"></i>Bien-être
                    </button>
                    <button onclick="filterCategory('facilities')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-concierge-bell mr-2"></i>Services
                    </button>
                    <button onclick="filterCategory('info')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-info-circle mr-2"></i>Informations
                    </button>
                </div>
            </div>

            <!-- Services Grid -->
            <div id="services-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Services will be loaded here -->
            </div>
        </div>

        <!-- Order Modal -->
        <div id="order-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div class="bg-white rounded-3xl p-8 max-w-md w-full">
                <h2 class="text-2xl font-bold mb-4" id="modal-title"></h2>
                <p class="text-gray-600 mb-4" id="modal-description"></p>
                <p class="text-3xl font-bold text-purple-700 mb-6" id="modal-price"></p>
                
                <label class="block mb-4">
                    <span class="text-gray-700 font-semibold">Quantité</span>
                    <input type="number" id="quantity" value="1" min="1" class="mt-1 block w-full rounded-lg border-gray-300 p-3">
                </label>
                
                <label class="block mb-6">
                    <span class="text-gray-700 font-semibold">Instructions spéciales</span>
                    <textarea id="special-requests" rows="3" class="mt-1 block w-full rounded-lg border-gray-300 p-3" placeholder="Allergies, préférences..."></textarea>
                </label>
                
                <div class="flex gap-3">
                    <button onclick="closeModal()" class="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300">
                        Annuler
                    </button>
                    <button onclick="confirmOrder()" class="flex-1 bg-purple-700 text-white py-3 rounded-xl font-semibold hover:bg-purple-800">
                        Commander
                    </button>
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script>
          let currentGuest = null;
          let currentServices = [];
          let selectedService = null;
          const roomNumber = '${room}';

          // Initialize
          async function init() {
            await loadGuest();
            await loadServices('all');
            updateTime();
            setInterval(updateTime, 1000);
          }

          // Load guest data
          async function loadGuest() {
            try {
              const response = await axios.get(\`/api/guest/\${roomNumber}\`);
              currentGuest = response.data;
              document.getElementById('guest-name').textContent = currentGuest.first_name;
              document.getElementById('checkout-date').textContent = 
                new Date(currentGuest.check_out).toLocaleDateString('fr-FR');
            } catch (error) {
              console.error('Error loading guest:', error);
            }
          }

          // Load services
          async function loadServices(category) {
            try {
              const response = await axios.get(\`/api/services?category=\${category}\`);
              currentServices = response.data;
              renderServices();
            } catch (error) {
              console.error('Error loading services:', error);
            }
          }

          // Render services
          function renderServices() {
            const grid = document.getElementById('services-grid');
            grid.innerHTML = currentServices.map(service => \`
              <div class="service-card glass rounded-2xl p-6 text-white" onclick="openOrder(\${service.id})">
                <div class="text-5xl mb-4">
                  <i class="fas \${service.icon}"></i>
                </div>
                <h3 class="text-xl font-bold mb-2">\${service.name_fr}</h3>
                <p class="text-sm opacity-80 mb-4">\${service.description_fr || ''}</p>
                <div class="flex items-center justify-between">
                  <span class="text-2xl font-bold">\${service.price > 0 ? service.price.toFixed(2) + ' $' : 'Gratuit'}</span>
                  <i class="fas fa-arrow-right text-xl"></i>
                </div>
              </div>
            \`).join('');
          }

          // Filter category
          function filterCategory(category) {
            // Update button styles
            document.querySelectorAll('.category-btn').forEach(btn => {
              btn.classList.remove('bg-white', 'text-purple-700');
              btn.classList.add('text-white');
            });
            event.target.closest('button').classList.add('bg-white', 'text-purple-700');
            event.target.closest('button').classList.remove('text-white');
            
            loadServices(category);
            
            // Log interaction
            if (currentGuest) {
              axios.post('/api/interactions', {
                guest_id: currentGuest.id,
                action_type: 'view',
                service_id: null
              });
            }
          }

          // Open order modal
          function openOrder(serviceId) {
            selectedService = currentServices.find(s => s.id === serviceId);
            if (!selectedService) return;

            document.getElementById('modal-title').textContent = selectedService.name_fr;
            document.getElementById('modal-description').textContent = selectedService.description_fr || '';
            document.getElementById('modal-price').textContent = 
              selectedService.price > 0 ? selectedService.price.toFixed(2) + ' $' : 'Gratuit';
            document.getElementById('order-modal').classList.remove('hidden');
            
            // Log interaction
            if (currentGuest) {
              axios.post('/api/interactions', {
                guest_id: currentGuest.id,
                service_id: serviceId,
                action_type: 'click'
              });
            }
          }

          // Close modal
          function closeModal() {
            document.getElementById('order-modal').classList.add('hidden');
            document.getElementById('quantity').value = 1;
            document.getElementById('special-requests').value = '';
          }

          // Confirm order
          async function confirmOrder() {
            if (!currentGuest || !selectedService) return;

            const quantity = parseInt(document.getElementById('quantity').value);
            const specialRequests = document.getElementById('special-requests').value;

            try {
              await axios.post('/api/orders', {
                guest_id: currentGuest.id,
                service_id: selectedService.id,
                quantity: quantity,
                special_requests: specialRequests
              });

              alert('✅ Commande confirmée! Nous vous servons dans quelques instants.');
              closeModal();
            } catch (error) {
              alert('❌ Erreur lors de la commande. Veuillez réessayer.');
              console.error('Order error:', error);
            }
          }

          // Update time
          function updateTime() {
            const now = new Date();
            document.getElementById('current-time').textContent = 
              now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
          }

          init();
        </script>
    </body>
    </html>
  `)
})

// ==================== ADMIN INTERFACE ====================

app.get('/admin', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hilo Admin Dashboard</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    </head>
    <body class="bg-gray-50">
        <div class="min-h-screen">
            <!-- Header -->
            <header class="bg-gradient-to-r from-purple-700 to-indigo-800 text-white shadow-lg">
                <div class="max-w-7xl mx-auto px-6 py-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h1 class="text-3xl font-bold">
                                <i class="fas fa-chart-line mr-3"></i>
                                Hilo Smart Mirror
                            </h1>
                            <p class="text-purple-200 mt-1">Tableau de bord administrateur</p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-purple-200">Mise à jour en temps réel</p>
                            <p class="text-lg font-bold" id="last-update"></p>
                        </div>
                    </div>
                </div>
            </header>

            <div class="max-w-7xl mx-auto px-6 py-8">
                <!-- KPI Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <!-- Total Interactions -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-blue-100 p-3 rounded-lg">
                                <i class="fas fa-mouse-pointer text-blue-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-blue-600" id="total-interactions">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Interactions totales</h3>
                    </div>

                    <!-- Total Orders -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-green-100 p-3 rounded-lg">
                                <i class="fas fa-shopping-cart text-green-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-green-600" id="total-orders">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Commandes</h3>
                    </div>

                    <!-- Total Revenue -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-purple-100 p-3 rounded-lg">
                                <i class="fas fa-dollar-sign text-purple-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-purple-600" id="total-revenue">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Revenus totaux</h3>
                    </div>

                    <!-- Conversion Rate -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-orange-100 p-3 rounded-lg">
                                <i class="fas fa-percentage text-orange-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-orange-600" id="conversion-rate">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Taux de conversion</h3>
                    </div>
                </div>

                <!-- Charts Row -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <!-- Top Services -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <h2 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-trophy text-yellow-500 mr-2"></i>
                            Services les plus populaires
                        </h2>
                        <canvas id="top-services-chart"></canvas>
                    </div>

                    <!-- Orders by Time -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <h2 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-clock text-blue-500 mr-2"></i>
                            Commandes par période
                        </h2>
                        <canvas id="time-chart"></canvas>
                    </div>
                </div>

                <!-- Recent Orders Table -->
                <div class="bg-white rounded-xl shadow-md p-6">
                    <h2 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-receipt text-green-500 mr-2"></i>
                        Commandes récentes
                    </h2>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="border-b-2 border-gray-200">
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Date/Heure</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Chambre</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Client</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Service</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Montant</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                                </tr>
                            </thead>
                            <tbody id="orders-table-body">
                                <!-- Orders will be loaded here -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script>
          let topServicesChart = null;
          let timeChart = null;

          async function loadDashboard() {
            await Promise.all([
              loadStats(),
              loadTopServices(),
              loadOrdersByTime(),
              loadRecentOrders()
            ]);
            updateLastUpdateTime();
          }

          async function loadStats() {
            try {
              const response = await axios.get('/api/admin/stats');
              const stats = response.data;
              
              document.getElementById('total-interactions').textContent = stats.total_interactions;
              document.getElementById('total-orders').textContent = stats.total_orders;
              document.getElementById('total-revenue').textContent = stats.total_revenue.toFixed(2) + ' $';
              document.getElementById('conversion-rate').textContent = stats.conversion_rate.toFixed(1) + '%';
            } catch (error) {
              console.error('Error loading stats:', error);
            }
          }

          async function loadTopServices() {
            try {
              const response = await axios.get('/api/admin/top-services');
              const services = response.data.slice(0, 8);
              
              const ctx = document.getElementById('top-services-chart');
              
              if (topServicesChart) {
                topServicesChart.destroy();
              }
              
              topServicesChart = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: services.map(s => s.name_fr),
                  datasets: [{
                    label: 'Commandes',
                    data: services.map(s => s.order_count),
                    backgroundColor: 'rgba(147, 51, 234, 0.7)',
                    borderColor: 'rgba(147, 51, 234, 1)',
                    borderWidth: 2
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: { stepSize: 1 }
                    }
                  }
                }
              });
            } catch (error) {
              console.error('Error loading top services:', error);
            }
          }

          async function loadOrdersByTime() {
            try {
              const response = await axios.get('/api/admin/orders-by-time');
              const data = response.data;
              
              const timeLabels = {
                'morning': 'Matin',
                'afternoon': 'Après-midi',
                'evening': 'Soir',
                'night': 'Nuit'
              };
              
              const ctx = document.getElementById('time-chart');
              
              if (timeChart) {
                timeChart.destroy();
              }
              
              timeChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                  labels: data.map(d => timeLabels[d.time_of_day] || d.time_of_day),
                  datasets: [{
                    data: data.map(d => d.count),
                    backgroundColor: [
                      'rgba(59, 130, 246, 0.7)',
                      'rgba(34, 197, 94, 0.7)',
                      'rgba(249, 115, 22, 0.7)',
                      'rgba(139, 92, 246, 0.7)'
                    ],
                    borderColor: [
                      'rgba(59, 130, 246, 1)',
                      'rgba(34, 197, 94, 1)',
                      'rgba(249, 115, 22, 1)',
                      'rgba(139, 92, 246, 1)'
                    ],
                    borderWidth: 2
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true
                }
              });
            } catch (error) {
              console.error('Error loading orders by time:', error);
            }
          }

          async function loadRecentOrders() {
            try {
              const response = await axios.get('/api/admin/recent-orders');
              const orders = response.data;
              
              const tbody = document.getElementById('orders-table-body');
              tbody.innerHTML = orders.map(order => {
                const statusClass = order.status === 'completed' ? 'bg-green-100 text-green-800' : 
                                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                  'bg-gray-100 text-gray-800';
                
                return \`
                  <tr class="border-b border-gray-100 hover:bg-gray-50">
                    <td class="py-3 px-4">\${new Date(order.ordered_at).toLocaleString('fr-FR')}</td>
                    <td class="py-3 px-4 font-semibold">\${order.room_number}</td>
                    <td class="py-3 px-4">\${order.first_name} \${order.last_name}</td>
                    <td class="py-3 px-4">\${order.service_name}</td>
                    <td class="py-3 px-4 font-bold">\${order.total_price.toFixed(2)} $</td>
                    <td class="py-3 px-4">
                      <span class="px-3 py-1 rounded-full text-sm font-semibold \${statusClass}">
                        \${order.status === 'completed' ? 'Complété' : order.status === 'pending' ? 'En cours' : order.status}
                      </span>
                    </td>
                  </tr>
                \`;
              }).join('');
            } catch (error) {
              console.error('Error loading recent orders:', error);
            }
          }

          function updateLastUpdateTime() {
            document.getElementById('last-update').textContent = 
              new Date().toLocaleTimeString('fr-FR');
          }

          // Auto-refresh every 30 seconds
          setInterval(loadDashboard, 30000);

          // Initial load
          loadDashboard();
        </script>
    </body>
    </html>
  `)
})

// ==================== HOME PAGE ====================

app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hilo Smart Mirror - Demo</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gradient-to-br from-purple-700 via-indigo-800 to-blue-900 min-h-screen flex items-center justify-center p-6">
        <div class="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-12">
            <div class="text-center mb-12">
                <div class="text-6xl mb-6">
                    <i class="fas fa-sparkles text-purple-700"></i>
                </div>
                <h1 class="text-5xl font-bold text-gray-800 mb-4">Hilo Smart Mirror</h1>
                <p class="text-xl text-gray-600">Solution intelligente pour hôtels de luxe</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div class="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-2xl p-8 hover:shadow-xl transition">
                    <i class="fas fa-user text-4xl mb-4"></i>
                    <h2 class="text-2xl font-bold mb-3">Interface Client</h2>
                    <p class="mb-6 opacity-90">Expérience immersive pour vos clients depuis leur chambre</p>
                    <a href="/mirror/301" class="inline-block bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition">
                        Voir la démo <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>

                <div class="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-2xl p-8 hover:shadow-xl transition">
                    <i class="fas fa-chart-line text-4xl mb-4"></i>
                    <h2 class="text-2xl font-bold mb-3">Dashboard Admin</h2>
                    <p class="mb-6 opacity-90">Analytics et KPIs en temps réel pour optimiser vos revenus</p>
                    <a href="/admin" class="inline-block bg-white text-indigo-700 px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition">
                        Accéder au dashboard <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </div>

            <div class="bg-gray-50 rounded-2xl p-8">
                <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
                    <i class="fas fa-star text-yellow-500 mr-2"></i>
                    Chambres de démonstration
                </h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <a href="/mirror/301" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 301</p>
                        <p class="text-sm text-gray-500">Sophie Martin</p>
                    </a>
                    <a href="/mirror/302" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 302</p>
                        <p class="text-sm text-gray-500">John Smith</p>
                    </a>
                    <a href="/mirror/405" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 405</p>
                        <p class="text-sm text-gray-500">David Johnson</p>
                    </a>
                    <a href="/mirror/501" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 501</p>
                        <p class="text-sm text-gray-500">Michael Brown</p>
                    </a>
                </div>
            </div>

            <div class="mt-8 text-center text-gray-500">
                <p class="text-sm">
                    <i class="fas fa-info-circle mr-2"></i>
                    Mockup fonctionnel avec données fictives • Hilo Smart Mirror © 2026
                </p>
            </div>
        </div>
    </body>
    </html>
  `)
})

// Helper function
function getTimeOfDay() {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 22) return 'evening'
  return 'night'
}

export default app
