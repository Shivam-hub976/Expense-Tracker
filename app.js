// State Management
let state = {
  salary: 0,
  expenses: [],
  currency: 'INR',
  exchangeRate: 1,
  allRates: {} 
};
let expenseChart = null;

// DOM Elements
const els = {
  salaryForm: document.getElementById('salary-form'),
  salaryInput: document.getElementById('salary-input'),
  expenseForm: document.getElementById('expense-form'),
  expenseName: document.getElementById('expense-name'),
  expenseAmount: document.getElementById('expense-amount'),
  displaySalary: document.getElementById('display-salary'),
  displayExpenses: document.getElementById('display-expenses'),
  displayBalance: document.getElementById('display-balance'),
  expenseList: document.getElementById('expense-ul'),
  errorBox: document.getElementById('error-message'),
  chartCanvas: document.getElementById('expense-chart'),
  thresholdAlert: document.getElementById('threshold-alert'),
  currencySelector: document.getElementById('currency-selector'),
  pdfBtn: document.getElementById('download-pdf-btn')
};

// LocalStorage
function saveState() {
  localStorage.setItem('cashflow_sprint2_inr_state', JSON.stringify({
    salary: state.salary,
    expenses: state.expenses
  }));
}

function loadState() {
  try {
    const savedData = localStorage.getItem('cashflow_sprint2_inr_state');
    if (!savedData) return;
    
    const parsed = JSON.parse(savedData);
    
    // Robust Fallbacks: Explicit type checking prevents silent NaN propagation
    state.salary = typeof parsed.salary === 'number' ? parsed.salary : 0;
    state.expenses = Array.isArray(parsed.expenses) ? parsed.expenses : [];
  } catch (e) {
    // Failsafe: Reset to clean state if data is corrupted
    console.warn("Corrupted save data detected. Resetting to defaults.", e);
    state.salary = 0;
    state.expenses = [];
  }
}

// Utilities
function showError(msg) {
  els.errorBox.textContent = msg;
  els.errorBox.classList.remove('hidden');
  
  // Auto-hide after 4 seconds
  setTimeout(() => {
    els.errorBox.classList.add('hidden');
    els.errorBox.textContent = '';
  }, 4000);
}

function formatMoney(amount) {
  const convertedAmount = amount * state.exchangeRate;
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: state.currency
  }).format(convertedAmount);
}

// Render UI
function renderUI() {
  const totalExpenses = state.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const balance = state.salary - totalExpenses;

  // Update Text Summaries
  els.displaySalary.textContent = formatMoney(state.salary);
  els.displayExpenses.textContent = formatMoney(totalExpenses);
  els.displayBalance.textContent = formatMoney(balance);

  // Threshold Alert Logic (10% Warning)
  const isCritical = state.salary > 0 && balance < (state.salary * 0.10);
  
  if (isCritical) {
    els.thresholdAlert.classList.remove('hidden');
    els.displayBalance.classList.remove('text-success');
    els.displayBalance.classList.add('text-danger');
  } else {
    els.thresholdAlert.classList.add('hidden');
    els.displayBalance.classList.remove('text-danger');
    els.displayBalance.classList.add('text-success');
  }

  // Render Ledger (Using data attributes for secure Event Delegation)
  els.expenseList.innerHTML = '';
  state.expenses.forEach(exp => {
    const li = document.createElement('li');
    li.className = 'expense-item';
    li.innerHTML = `
      <strong>${exp.name}</strong>
      <div class="expense-actions">
        <span>${formatMoney(exp.amount)}</span>
        <button data-id="${exp.id}" class="delete-btn" aria-label="Delete ${exp.name}">Trash</button>
      </div>
    `;
    els.expenseList.appendChild(li);
  });

  // Update Chart Visualization
  updateChart(balance < 0 ? 0 : balance, totalExpenses);
}

function updateChart(balance, expenses) {
  const chartBalance = balance * state.exchangeRate;
  const chartExpenses = expenses * state.exchangeRate;

  if (expenseChart) {
    expenseChart.data.datasets[0].data = [chartBalance, chartExpenses];
    expenseChart.update();
  } else {
    expenseChart = new Chart(els.chartCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Balance', 'Expenses'],
        datasets: [{
          data: [chartBalance, chartExpenses],
          backgroundColor: ['#16a34a', '#dc2626'], 
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { 
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: function(context) {
                return ` ${context.label}: ${formatMoney(context.raw / state.exchangeRate)}`;
              }
            }
          }
        },
        cutout: '70%'
      }
    });
  }
}

// Event Delegation for Deleting Expenses
els.expenseList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const idToDelete = parseInt(e.target.getAttribute('data-id'), 10);
    state.expenses = state.expenses.filter(exp => exp.id !== idToDelete);
    saveState();
    renderUI();
  }
});

// Form Submissions
els.salaryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = parseFloat(els.salaryInput.value);
  
  if (isNaN(val) || val < 0) {
    return showError("Salary must be a valid positive number.");
  }
  
  // Convert back to base currency for secure local storage
  state.salary = val / state.exchangeRate;
  els.salaryForm.reset();
  
  saveState();
  renderUI();
});

els.expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = els.expenseName.value.trim();
  const amount = parseFloat(els.expenseAmount.value);

  // Tightened Guard Clause
  if (!name || isNaN(amount) || amount <= 0) {
    return showError("Provide a valid expense name and amount.");
  }

  // Convert back to base currency for secure local storage
  const baseAmount = amount / state.exchangeRate;
  state.expenses.push({ id: Date.now(), name, amount: baseAmount });
  
  els.expenseForm.reset();
  els.expenseName.focus(); // Returns focus for faster consecutive entry
  
  saveState();
  renderUI();
});

// Global Currency API Fetch
async function initializeCurrencies() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/INR');
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    
    state.allRates = data.rates;
    els.currencySelector.innerHTML = ''; 
    
    // Populate dropdown
    const fragment = document.createDocumentFragment();
    for (const currencyCode in state.allRates) {
      const option = document.createElement('option');
      option.value = currencyCode;
      option.textContent = currencyCode;
      if (currencyCode === state.currency) option.selected = true;
      fragment.appendChild(option);
    }
    els.currencySelector.appendChild(fragment);
    
  } catch (err) {
    console.error(err);
    showError("Failed to connect to currency server. Offline mode active (INR only).");
    els.currencySelector.innerHTML = '<option value="INR">INR (Offline)</option>';
  }
}

// Currency Change Listener
els.currencySelector.addEventListener('change', (e) => {
  state.currency = e.target.value;
  state.exchangeRate = state.allRates[state.currency] || 1;
  renderUI(); 
});

// jsPDF Export
els.pdfBtn.addEventListener('click', () => {
  if (!window.jspdf) return showError("PDF Library is still loading. Please try again in a moment.");
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  const totalExpenses = state.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const balance = state.salary - totalExpenses;

  doc.setFontSize(22);
  doc.setTextColor(37, 99, 235);
  doc.text("My Expense Report", 20, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42); // Slate text
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
  
  doc.text(`Total Salary: ${formatMoney(state.salary)}`, 20, 45);
  doc.text(`Total Expenses: ${formatMoney(totalExpenses)}`, 20, 55);
  doc.text(`Remaining Balance: ${formatMoney(balance)}`, 20, 65);
  
  doc.setFontSize(16);
  doc.text("Expense Breakdown", 20, 85);
  
  doc.setFontSize(12);
  let yPos = 95;
  
  if (state.expenses.length === 0) {
    doc.text("No expenses logged.", 20, yPos);
  } else {
    state.expenses.forEach((exp, index) => {
      // Prevent text from running off the bottom of the page
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
      doc.text(`${index + 1}. ${exp.name} ........................ ${formatMoney(exp.amount)}`, 20, yPos);
      yPos += 10;
    });
  }

  doc.save("My_Expense_Report.pdf");
});

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initializeCurrencies();
  renderUI();
});