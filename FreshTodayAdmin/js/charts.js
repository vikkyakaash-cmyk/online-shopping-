// Chart.js Implementations for Dashboard
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if canvases exist
    const salesCtx = document.getElementById('salesChart');
    const categoryCtx = document.getElementById('categoryChart');
    
    if (!salesCtx || !categoryCtx) return;

    // Common options for responsiveness and styling
    Chart.defaults.color = getComputedStyle(document.documentElement).getPropertyValue('--text-light').trim();
    Chart.defaults.font.family = "'Poppins', sans-serif";

    // Sales/Revenue Line Chart
    new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Revenue (₹)',
                data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 40000, 38000, 45000],
                borderColor: '#22C55E',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // Category Distribution Doughnut Chart
    new Chart(categoryCtx, {
        type: 'doughnut',
        data: {
            labels: ['Vegetables', 'Fruits', 'Dairy', 'Bakery'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#22C55E', '#F59E0B', '#3B82F6', '#EF4444'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { padding: 20, usePointStyle: true }
                }
            },
            cutout: '70%'
        }
    });
});
