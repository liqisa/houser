// 贷款计算器核心逻辑

// 上海最新房贷利率（2026年）
const INTEREST_RATES = {
    commercial: {
        first: 0.0305,  // 首套商业贷款
        second: 0.0306   // 二套商业贷款
    },
    fund: {
        first: 0.026,    // 首套公积金贷款
        second: 0.03075  // 二套公积金贷款
    }
};

// 上海税费计算规则
const TAX_RULES = {
    deedTax: {
        // 首套房
        first: {
            below90: 0.01,  // 90平米以下
            above90: 0.015, // 90平米以上
        },
        // 二套房
        second: {
            below90: 0.01,  // 90平米以下
            above90: 0.02,  // 90平米以上
        }
    },
    // 其他税费（如印花税、交易手续费等）
    otherTaxes: 0.005, // 约为房价的0.5%
};

// 计算等额本息还款
function calculateEqualPrincipalInterest(principal, annualRate, years) {
    const monthlyRate = annualRate / 12;
    const totalMonths = years * 12;
    const monthlyPayment = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
    const totalPayment = monthlyPayment * totalMonths;
    const totalInterest = totalPayment - principal;

    return {
        monthlyPayment,
        totalInterest,
        totalPayment
    };
}

// 计算等额本金还款
function calculateEqualPrincipal(principal, annualRate, years) {
    const monthlyRate = annualRate / 12;
    const totalMonths = years * 12;
    const monthlyPrincipal = principal / totalMonths;
    let totalInterest = 0;

    for (let i = 0; i < totalMonths; i++) {
        const remainingPrincipal = principal - (monthlyPrincipal * i);
        totalInterest += remainingPrincipal * monthlyRate;
    }

    const firstMonthPayment = monthlyPrincipal + (principal * monthlyRate);
    const totalPayment = principal + totalInterest;

    return {
        firstMonthPayment,
        totalInterest,
        totalPayment
    };
}

// 计算税费
function calculateTaxes(housePrice, isFirstHome = true, area = 90, is普通住宅 = true) {
    // 假设面积默认为90平米
    let deedTaxRate;
    if (isFirstHome) {
        deedTaxRate = area <= 90 ? TAX_RULES.deedTax.first.below90 : TAX_RULES.deedTax.first.above90;
    } else {
        deedTaxRate = area <= 90 ? TAX_RULES.deedTax.second.below90 : TAX_RULES.deedTax.second.above90;
    }

    const deedTax = housePrice * 10000 * deedTaxRate; // 转换为元
    
    // 根据是否为普通住宅计算其他税费
    let otherTaxes;
    if (is普通住宅) {
        // 普通住宅免征印花税，其他税费约为房价的0.3%
        otherTaxes = housePrice * 10000 * 0.003;
        console.log('普通住宅其他税费:', otherTaxes);
    } else {
        // 非普通住宅需要缴纳印花税，其他税费约为房价的0.5%
        otherTaxes = housePrice * 10000 * 0.005;
        console.log('非普通住宅其他税费:', otherTaxes);
    }

    console.log('税费计算结果:', { deedTax, otherTaxes, totalTaxes: deedTax + otherTaxes });

    return {
        deedTax,
        otherTaxes,
        totalTaxes: deedTax + otherTaxes
    };
}

// 计算成本
function calculatePrepayment(principal, annualRate, years, prepaymentYear) {
    if (prepaymentYear <= 0) {
        return {
            totalTaxes: 0,
            annualCost: 0
        };
    }

    // 限制prepaymentYear不超过贷款年限
    const actualPrepaymentYear = Math.min(prepaymentYear, years);
    const monthlyRate = annualRate / 12;
    const totalMonths = years * 12;
    const prepaymentMonths = actualPrepaymentYear * 12;

    // 计算等额本息还款
    const monthlyPayment = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

    // 计算已还利息
    let totalInterestPaid = 0;
    let remainingPrincipal = principal;

    for (let i = 0; i < prepaymentMonths; i++) {
        const monthlyInterest = remainingPrincipal * monthlyRate;
        totalInterestPaid += monthlyInterest;
        remainingPrincipal -= (monthlyPayment - monthlyInterest);
    }

    // 计算税费（默认按普通住宅计算）
    const taxes = calculateTaxes(principal / 10000, true, 90, true); // 转换为万元

    const totalCost = totalInterestPaid + taxes.totalTaxes;
    const annualCost = totalCost / actualPrepaymentYear;

    return {
        totalTaxes: totalCost,
        annualCost
    };
}

// 生成持有年份与平均每年成本的关系数据
function generateCostData(principal, annualRate, years) {
    const data = [];

    for (let year = 1; year <= years; year++) {
        const result = calculatePrepayment(principal, annualRate, years, year);
        data.push({
            year,
            annualCost: result.annualCost
        });
    }

    return data;
}

// 主计算函数
function calculateLoan() {
    const housePriceElement = document.getElementById('house-price');
    const downPaymentElement = document.getElementById('down-payment');
    const fundLoanElement = document.getElementById('fund-loan');
    const commercialLoanElement = document.getElementById('commercial-loan');
    const loanTermElement = document.getElementById('loan-term');
    const houseTypeElement = document.getElementById('house-type');

    if (!housePriceElement || !downPaymentElement || !fundLoanElement || !commercialLoanElement || !loanTermElement || !houseTypeElement) {
        alert('页面元素缺失');
        return;
    }

    const housePrice = parseFloat(housePriceElement.value);
    const downPayment = parseFloat(downPaymentElement.value);
    const fundLoan = parseFloat(fundLoanElement.value);
    const commercialLoan = parseFloat(commercialLoanElement.value);
    const loanTerm = parseInt(loanTermElement.value);
    const houseType = houseTypeElement.value;

    // 验证输入
    if (isNaN(housePrice) || isNaN(downPayment) || isNaN(fundLoan) || isNaN(commercialLoan) || isNaN(loanTerm) || !houseType) {
        alert('请输入有效的数字');
        return;
    }

    // 首付预算不能超过房屋总价
    if (downPayment > housePrice) {
        alert('首付预算不能超过房屋总价');
        return;
    }

    // 公积金贷款 + 首付 + 商业贷款 必须要等于房屋总价
    const totalPayment = downPayment + fundLoan + commercialLoan;
    if (Math.abs(totalPayment - housePrice) > 0.01) { // 允许0.01的误差
        alert('公积金贷款 + 首付 + 商业贷款 必须要等于房屋总价');
        return;
    }

    // 计算总贷款金额
    const totalLoan = fundLoan + commercialLoan;

    // 获取对应类型的利率
    const commercialRate = INTEREST_RATES.commercial[houseType];
    const fundRate = INTEREST_RATES.fund[houseType];

    // 更新利率展示
    const fundRateElement = document.getElementById('fund-rate');
    const commercialRateElement = document.getElementById('commercial-rate');
    if (fundRateElement && commercialRateElement) {
        fundRateElement.textContent = (fundRate * 100).toFixed(2) + '%';
        commercialRateElement.textContent = (commercialRate * 100).toFixed(2) + '%';
    }

    // 计算公积金贷款
    const fundResult = calculateEqualPrincipalInterest(fundLoan * 10000, fundRate, loanTerm);

    // 计算商业贷款
    const commercialResult = calculateEqualPrincipalInterest(commercialLoan * 10000, commercialRate, loanTerm);

    // 计算等额本息总月供
    const totalMonthlyPayment = fundResult.monthlyPayment + commercialResult.monthlyPayment;
    const totalInterest = fundResult.totalInterest + commercialResult.totalInterest;

    // 计算等额本金
    const fundPrincipalResult = calculateEqualPrincipal(fundLoan * 10000, fundRate, loanTerm);
    const commercialPrincipalResult = calculateEqualPrincipal(commercialLoan * 10000, commercialRate, loanTerm);
    const totalFirstMonthlyPayment = fundPrincipalResult.firstMonthPayment + commercialPrincipalResult.firstMonthPayment;
    const totalPrincipalInterest = fundPrincipalResult.totalInterest + commercialPrincipalResult.totalInterest;

    // 计算税费（默认按普通住宅计算）
    const taxes = calculateTaxes(housePrice, true, 90, true);

    // 更新结果显示
    const equalPrincipalInterestElement = document.getElementById('equal-principal-interest');
    const totalInterestEqualElement = document.getElementById('total-interest-equal');
    const equalPrincipalFirstElement = document.getElementById('equal-principal-first');
    const totalInterestPrincipalElement = document.getElementById('total-interest-principal');
    const deedTaxElement = document.getElementById('deed-tax');
    const otherTaxesElement = document.getElementById('other-taxes');

    if (equalPrincipalInterestElement) equalPrincipalInterestElement.textContent = totalMonthlyPayment.toFixed(2);
    if (totalInterestEqualElement) totalInterestEqualElement.textContent = totalInterest.toFixed(2);
    if (equalPrincipalFirstElement) equalPrincipalFirstElement.textContent = totalFirstMonthlyPayment.toFixed(2);
    if (totalInterestPrincipalElement) totalInterestPrincipalElement.textContent = totalPrincipalInterest.toFixed(2);
    if (deedTaxElement) deedTaxElement.textContent = taxes.deedTax.toFixed(2);
    if (otherTaxesElement) otherTaxesElement.textContent = taxes.otherTaxes.toFixed(2);

    // 隐藏提前还贷结果
    const prepaymentResultElement = document.getElementById('prepayment-result');
    if (prepaymentResultElement) prepaymentResultElement.style.display = 'none';

    // 生成图表数据 - 基于贷款期限
    const weightedRate = (fundLoan * fundRate + commercialLoan * commercialRate) / totalLoan;
    const costData = generateCostData(totalLoan * 10000, weightedRate, loanTerm);
    // 调用全局的updateCostChart函数
    if (typeof updateCostChart === 'function') {
        updateCostChart(costData);
    }
}

// 绑定计算按钮事件
document.addEventListener('DOMContentLoaded', function () {
    const calculateLoanButton = document.getElementById('calculate-loan');
    if (calculateLoanButton) {
        calculateLoanButton.addEventListener('click', calculateLoan);
    }
});