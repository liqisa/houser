// 计算租售比
function calculateRentRatio() {
    console.log('calculateRentRatio called');
    const housePriceElement = document.getElementById('house-price-rent');
    const monthlyRentElement = document.getElementById('monthly-rent');

    if (!housePriceElement || !monthlyRentElement) {
        alert('页面元素缺失');
        return;
    }

    const housePrice = parseFloat(housePriceElement.value);
    const monthlyRent = parseFloat(monthlyRentElement.value);

    console.log('housePrice:', housePrice);
    console.log('monthlyRent:', monthlyRent);

    // 验证输入
    if (isNaN(housePrice) || isNaN(monthlyRent) || housePrice <= 0) {
        alert('请输入有效的数字');
        return;
    }

    // 计算年租金
    const annualRent = monthlyRent * 12;

    // 计算租售比（年租金/房价）
    const rentRatio = (annualRent / (housePrice * 10000)) * 100; // 转换为百分比

    console.log('annualRent:', annualRent);
    console.log('rentRatio:', rentRatio);

    // 更新结果显示
    const rentRatioElement = document.getElementById('rent-ratio');
    const annualRentElement = document.getElementById('annual-rent');

    console.log('rentRatioElement:', rentRatioElement);
    console.log('annualRentElement:', annualRentElement);

    if (rentRatioElement) rentRatioElement.textContent = rentRatio.toFixed(2);
    if (annualRentElement) annualRentElement.textContent = annualRent.toFixed(2);
}

// 绑定计算按钮事件
document.addEventListener('DOMContentLoaded', function() {
    const calculateRentRatioButton = document.getElementById('calculate-rent');
    if (calculateRentRatioButton) {
        calculateRentRatioButton.addEventListener('click', calculateRentRatio);
    }
});