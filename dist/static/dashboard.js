/**
 * Dashboard JavaScript - Hilo Smart Mirror Admin
 * Best Western Centre-Ville Montréal
 */

// ============================================================================
// 1. GLOBAL VARIABLES
// ============================================================================

let currentCharts = {
    revenue: null,
    category: null
};

let currentPeriod = '30d'; // Default period

// ============================================================================
// 2. AUTH CHECK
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
// 3. LOAD USER INFO
// ============================================================================

function loadUserInfo() {
    const user = checkAuth();
    if (user) {
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }
}

// ============================================================================
// 4. PERIOD FILTER HANDLER
// ============================================================================

function setupPeriodFilter() {
    const periodFilter = document.getElementById('period-filter');
    
    periodFilter.addEventListener('change', async (e) => {
        currentPeriod = e.target.value;
        
        // Show loading state
        showLoadingState();
        
        // Reload analytics with new period
        await loadAnalytics(currentPeriod);
        
        // Hide loading state
        hideLoadingState();
    });
}

function showLoadingState() {
    // Add loading class to main content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.opacity = '0.6';
        mainContent.style.pointerEvents = 'none';
    }
}

function hideLoadingState() {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.opacity = '1';
        mainContent.style.pointerEvents = 'auto';
    }
}

// ============================================================================
// 5. LOAD ANALYTICS DATA
// ============================================================================

async function loadAnalytics(period = '30d') {
    try {
        // Map period to filename
        const fileMap = {
            '24h': 'analytics-24h.json',
            '7d': 'analytics-7d.json',
            '30d': 'analytics-30d.json',
            'custom': 'analytics-30d.json' // Use 30d for custom (mockup)
        };
        
        const filename = fileMap[period] || 'analytics-30d.json';
        const response = await fetch(`/static/data/${filename}`);
        const data = await response.json();
        
        // Update KPIs
        updateKPIs(data.overview);
        
        // Update Mirror Status
        updateMirrorStatus(data.mirror_status);
        
        // Destroy old charts if they exist
        if (currentCharts.revenue) {
            currentCharts.revenue.destroy();
        }
        if (currentCharts.category) {
            currentCharts.category.destroy();
        }
        
        // Create Charts
        currentCharts.revenue = createRevenueChart(data.revenue_evolution, period);
        currentCharts.category = createCategoryChart(data.revenue_by_category);
        
    } catch (error) {
        console.error('Error loading analytics:', error);
    }
}

// ============================================================================
// 6. UPDATE KPIs
// ============================================================================

function updateKPIs(overview) {
    // Format numbers
    const formatNumber = (num) => num.toLocaleString('fr-CA');
    const formatCurrency = (num) => num.toLocaleString('fr-CA') + ' $';
    
    // Update values with animation
    animateValue('kpi-revenue', formatCurrency(overview.total_revenue));
    animateValue('kpi-utilization', overview.utilization_rate + '%');
    animateValue('kpi-orders', formatNumber(overview.total_interactions));
    animateValue('kpi-satisfaction', overview.avg_satisfaction.toFixed(1) + '/5');
    
    // Update trends (keep the same for now since they're relative)
    // In a real app, these would be calculated based on previous period
}

function animateValue(elementId, newValue) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.transition = 'opacity 0.3s';
        element.style.opacity = '0.4';
        
        setTimeout(() => {
            element.textContent = newValue;
            element.style.opacity = '1';
        }, 150);
    }
}

// ============================================================================
// 7. UPDATE MIRROR STATUS
// ============================================================================

function updateMirrorStatus(status) {
    // Calculate percentages
    const activePercent = Math.round((status.active / status.total) * 100);
    const inactivePercent = Math.round((status.inactive / status.total) * 100);
    const maintenancePercent = Math.round((status.maintenance / status.total) * 100);
    
    // Update values with animation
    animateValue('mirrors-active', status.active);
    animateValue('mirrors-inactive', status.inactive);
    animateValue('mirrors-maintenance', status.maintenance);
    
    // Update percentages in the labels
    const activeLabel = document.querySelector('#mirrors-active').nextElementSibling;
    const inactiveLabel = document.querySelector('#mirrors-inactive').nextElementSibling;
    const maintenanceLabel = document.querySelector('#mirrors-maintenance').nextElementSibling;
    
    if (activeLabel) activeLabel.textContent = `Actifs (${activePercent}%)`;
    if (inactiveLabel) inactiveLabel.textContent = `Inactifs (${inactivePercent}%)`;
    if (maintenanceLabel) maintenanceLabel.textContent = `Maintenance (${maintenancePercent}%)`;
}

// ============================================================================
// 8. CHART.JS CONFIGURATION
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
// 9. CREATE REVENUE CHART (Line)
// ============================================================================

function createRevenueChart(revenueData, period) {
    const ctx = document.getElementById('revenueChart');
    
    // Adjust labels based on period
    let labelPrefix = 'Jour';
    if (period === '24h') {
        labelPrefix = 'Heure';
    } else if (period === '7d') {
        labelPrefix = 'Jour';
    } else {
        labelPrefix = 'Jour';
    }
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: revenueData.map(d => `${labelPrefix} ${d.day}`),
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
// 10. CREATE CATEGORY CHART (Doughnut)
// ============================================================================

function createCategoryChart(categoryData) {
    const ctx = document.getElementById('categoryChart');
    
    return new Chart(ctx, {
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
// 11. INIT
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    loadUserInfo();
    setupPeriodFilter();
    loadAnalytics(currentPeriod);
});
