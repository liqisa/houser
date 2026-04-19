// 保存数据到本地存储
function savePropertyData() {
    const propertyNameElement = document.getElementById('property-name');
    const propertyPriceElement = document.getElementById('property-price');
    const propertyRentElement = document.getElementById('property-rent');
    const propertyAreaElement = document.getElementById('property-area');
    const propertyLocationElement = document.getElementById('property-location');
    const propertyFloorElement = document.getElementById('property-floor');

    if (!propertyNameElement || !propertyPriceElement || !propertyRentElement || !propertyAreaElement || !propertyLocationElement || !propertyFloorElement) {
        alert('页面元素缺失');
        return;
    }

    const propertyName = propertyNameElement.value;
    const propertyPrice = parseFloat(propertyPriceElement.value);
    const propertyRent = parseFloat(propertyRentElement.value);
    const propertyArea = parseFloat(propertyAreaElement.value);
    const propertyLocation = propertyLocationElement.value;
    const propertyFloor = parseInt(propertyFloorElement.value);

    // 验证输入
    if (!propertyName || isNaN(propertyPrice) || isNaN(propertyRent) || isNaN(propertyArea) || 
        !propertyLocation || isNaN(propertyFloor)) {
        alert('请填写所有必填字段');
        return;
    }

    // 创建房产数据对象
    const propertyData = {
        id: Date.now(), // 使用时间戳作为唯一ID
        name: propertyName,
        price: propertyPrice,
        rent: propertyRent,
        area: propertyArea,
        location: propertyLocation,
        floor: propertyFloor,
        savedAt: new Date().toISOString()
    };

    // 从本地存储获取现有数据
    let savedProperties = [];
    const existingData = localStorage.getItem('properties');
    if (existingData) {
        try {
            savedProperties = JSON.parse(existingData);
        } catch (error) {
            console.error('解析本地存储数据失败:', error);
            savedProperties = [];
        }
    }

    // 添加新数据
    savedProperties.push(propertyData);

    // 保存回本地存储
    localStorage.setItem('properties', JSON.stringify(savedProperties));

    // 显示保存成功消息
    alert('数据保存成功！');

    // 清空表单
    const saveForm = document.getElementById('save-form');
    if (saveForm instanceof HTMLFormElement) {
        saveForm.reset();
    }

    // 更新已保存数据列表
    displaySavedProperties();
}

// 显示已保存的数据
function displaySavedProperties() {
    const savedPropertiesElement = document.getElementById('saved-properties');
    if (!savedPropertiesElement) return;

    // 从本地存储获取数据
    let savedProperties = [];
    const existingData = localStorage.getItem('properties');
    if (existingData) {
        try {
            savedProperties = JSON.parse(existingData);
        } catch (error) {
            console.error('解析本地存储数据失败:', error);
            savedProperties = [];
        }
    }

    // 清空现有内容
    savedPropertiesElement.innerHTML = '';

    // 如果没有数据，显示提示
    if (savedProperties.length === 0) {
        savedPropertiesElement.innerHTML = '<p>暂无保存的数据</p>';
        return;
    }

    // 创建数据列表
    const ul = document.createElement('ul');
    savedProperties.forEach(property => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${property.name}</strong><br>
            总价: ${property.price} 万元<br>
            月租金: ${property.rent} 元<br>
            面积: ${property.area} 平方米<br>
            位置: ${property.location}<br>
            楼层: ${property.floor}<br>
            保存时间: ${new Date(property.savedAt).toLocaleString()}
        `;
        ul.appendChild(li);
    });

    savedPropertiesElement.appendChild(ul);
}

// 绑定保存按钮事件
const savePropertyButton = document.getElementById('save-property');
if (savePropertyButton) {
    savePropertyButton.addEventListener('click', savePropertyData);
}

// 页面加载时显示已保存的数据
document.addEventListener('DOMContentLoaded', displaySavedProperties);