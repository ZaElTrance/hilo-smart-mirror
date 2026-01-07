/**
 * Dashboard JavaScript - Hilo Smart Mirror Admin
 * Best Western Centre-Ville Montréal
 */

// ============================================================================
// 1. AUTH CHECK
// ============================================================================

function checkAuth() {
    const currentUser = sessionStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = '/login.html';
        return null;
    }
    return JSON.parse(currentUser);
}

function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = '/login.html';
}

// ============================================================================
// 2. LOAD USER INFO
// ============================================================================

function loadUserInfo() {
    const user = checkAuth();
    if (user) {
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }
}

// ============================================================================
// 3. LOAD ANALYTICS DATA
// ============================================================================

async function loadAnalytics() {
    try {
        const response = await fetch('/static/data/analytics.json');
        const data = await response.json();
        
        // Update KPIs
        updateKPIs(data.overview);
        
        // Update Mirror Status
        updateMirrorStatus(data.mirror_status);
        
        // Create Charts
        createRevenueChart(data.revenue_evolution);
        createCategoryChart(data.revenue_by_category);
        
    } catch (error) {
        console.error('Error loading analytics:', error);
    }
}

// ============================================================================
// 4. UPDATE KPIs
// ============================================================================

function updateKPIs(overview) {
    // Format numbers
    const formatNumber = (num) => num.toLocaleString('fr-CA');
    const formatCurrency = (num) => num.toLocaleString('fr-CA') + ' $';
    
    // Update values
    document.getElementById('kpi-revenue').textContent = formatCurrency(overview.total_revenue);
    document.getElementById('kpi-utilization').textContent = overview.utilization_rate + '%';
    document.getElementById('kpi-orders').textContent = formatNumber(overview.total_interactions);
    document.getElementById('kpi-satisfaction').textContent = overview.avg_satisfaction.toFixed(1) + '/5';
}

// ============================================================================
// 5. UPDATE MIRROR STATUS
// ============================================================================

function updateMirrorStatus(status) {
    document.getElementById('mirrors-active').textContent = status.active;
    document.getElementById('mirrors-inactive').textContent = status.inactive;
    document.getElementById('mirrors-maintenance').textContent = status.maintenance;
}

// ============================================================================
// 6. CHART.JS CONFIGURATION
// ============================================================================

// Global Chart.js defaults
Chart.defaults.font.family = 'Arial, Helvetica, sans-serif';
Chart.defaults.font.size = 14;
Chart.defaults.color = '#333333';

// Chart colors (Best Western)
const chartColors = {
    primary: '#003D7A',
    secondary: '#0078D4',
    accent: '#FFB81C',
    success: '#28A745',
    warning: '#FFA500',
    danger: '#DC3545',
    neutral: '#E0E0E0'
};

// ============================================================================
// 7. CREATE REVENUE CHART (Line)
// ============================================================================

function createRevenueChart(revenueData) {
    const ctx = document.getElementById('revenueChart');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: revenueData.map(d => `Jour ${d.day}`),
            datasets: [{
                label: 'Revenus (CAD)',
                data: revenueData.map(d => d.revenue),
                borderColor: chartColors.primary,
                backgroundColor: 'rgba(0, 61, 122, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: '#FFFFFF',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 14
                    },
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toLocaleString('fr-CA') + ' $';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value.toLocaleString('fr-CA') + ' $';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================================================
// 8. CREATE CATEGORY CHART (Doughnut)
// ============================================================================

function createCategoryChart(categoryData) {
    const ctx = document.getElementById('categoryChart');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categoryData.map(c => c.category),
            datasets: [{
                data: categoryData.map(c => c.revenue),
                backgroundColor: [
                    chartColors.primary,    // Food & Beverage
                    chartColors.secondary,  // Business
                    chartColors.accent,     // Fitness
                    chartColors.success,    // Hotel Services
                    chartColors.warning,    // Retail
                    chartColors.neutral     // Information
                ],
                borderWidth: 2,
                borderColor: '#FFFFFF',
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'right',
                    labels: {
                        padding: 15,
                        font: {
                            size: 14
                        },
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    const percentage = categoryData[i].percentage;
                                    return {
                                        text: `${label}: ${value.toLocaleString('fr-CA')} $ (${percentage}%)`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 14
                    },
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const percentage = categoryData[context.dataIndex].percentage;
                            const orders = categoryData[context.dataIndex].orders;
                            return [
                                `${label}`,
                                `Revenus: ${value.toLocaleString('fr-CA')} $`,
                                `Part: ${percentage}%`,
                                `Commandes: ${orders}`
                            ];
                        }
                    }
                }
            }
        }
    });
}

// ============================================================================
// 9. INIT
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    loadUserInfo();
    loadAnalytics();
});
