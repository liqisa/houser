// 图表功能逻辑

let costChart = null;

// 更新成本图表
function updateCostChart(data) {
    const chartElement = document.getElementById('cost-chart');
    if (!chartElement) return;

    const ctx = chartElement.getContext('2d');
    if (!ctx) return;

    // 准备数据
    const labels = data.map(item => item.year);
    const values = data.map(item => item.annualCost);

    // 销毁现有图表
    if (costChart) {
        costChart.destroy();
    }

    // 创建新图表
    costChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '平均每年成本（元）',
                data: values,
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '持有年份'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '平均每年成本（元）'
                    },
                    beginAtZero: true
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: '持有年份与平均每年成本关系（税费+贷款利息）'
                }
            }
        }
    });
}