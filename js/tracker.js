// YatraMitra - Expense Tracker & Group Splitter Engine

class ExpenseTracker {
  constructor() {
    this.totalBudget = parseFloat(localStorage.getItem('ym_budget')) || 5000;
    this.expenses = JSON.parse(localStorage.getItem('ym_expenses')) || [
      { id: 1, title: 'Zostel Dorm Bed (2 Nights)', amount: 1100, category: 'Stay', date: '2026-08-05' },
      { id: 2, title: 'White Water Rafting 16km', amount: 800, category: 'Activities', date: '2026-08-06' },
      { id: 3, title: 'Beatles Cafe & Thali', amount: 550, category: 'Food', date: '2026-08-06' },
      { id: 4, title: 'Scooter Rental & Fuel', amount: 450, category: 'Transport', date: '2026-08-07' }
    ];

    this.groupMembers = JSON.parse(localStorage.getItem('ym_group_members')) || ['Rahul', 'Ananya', 'Vikram', 'Priya'];
    this.groupExpenses = JSON.parse(localStorage.getItem('ym_group_expenses')) || [
      { id: 101, title: 'Highway Taxi to Rishikesh', amount: 2400, paidBy: 'Rahul', splitAmong: ['Rahul', 'Ananya', 'Vikram', 'Priya'] },
      { id: 102, title: 'Dinner Thali at Chotiwala', amount: 1200, paidBy: 'Ananya', splitAmong: ['Rahul', 'Ananya', 'Vikram', 'Priya'] },
      { id: 103, title: 'Scooter Fuel Deposit', amount: 600, paidBy: 'Vikram', splitAmong: ['Rahul', 'Ananya', 'Vikram', 'Priya'] }
    ];

    this.init();
  }

  init() {
    this.renderBudgetOverview();
    this.renderExpensesList();
    this.renderChart();
    this.renderGroupMembers();
    this.renderGroupExpenses();
    this.calculateSettleUp();
    this.bindEvents();
  }

  save() {
    localStorage.setItem('ym_budget', this.totalBudget);
    localStorage.setItem('ym_expenses', JSON.stringify(this.expenses));
    localStorage.setItem('ym_group_members', JSON.stringify(this.groupMembers));
    localStorage.setItem('ym_group_expenses', JSON.stringify(this.groupExpenses));
  }

  bindEvents() {
    // Budget Form
    const setBudgetBtn = document.getElementById('set-budget-btn');
    if (setBudgetBtn) {
      setBudgetBtn.addEventListener('click', () => {
        const val = parseFloat(document.getElementById('budget-input').value);
        if (!isNaN(val) && val > 0) {
          this.totalBudget = val;
          this.save();
          this.renderBudgetOverview();
        }
      });
    }

    // Add Personal Expense Form
    const expForm = document.getElementById('add-expense-form');
    if (expForm) {
      expForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('exp-title-input').value;
        const amount = parseFloat(document.getElementById('exp-amount-input').value);
        const category = document.getElementById('exp-cat-select').value;
        
        if (title && !isNaN(amount) && amount > 0) {
          this.expenses.unshift({
            id: Date.now(),
            title,
            amount,
            category,
            date: new Date().toISOString().split('T')[0]
          });
          this.save();
          this.renderBudgetOverview();
          this.renderExpensesList();
          this.renderChart();
          expForm.reset();
        }
      });
    }

    // Add Group Member
    const addMemberBtn = document.getElementById('add-member-btn');
    if (addMemberBtn) {
      addMemberBtn.addEventListener('click', () => {
        const input = document.getElementById('member-name-input');
        const name = input.value.trim();
        if (name && !this.groupMembers.includes(name)) {
          this.groupMembers.push(name);
          this.save();
          this.renderGroupMembers();
          this.updateGroupDropdowns();
          input.value = '';
        }
      });
    }

    // Add Group Expense Form
    const groupExpForm = document.getElementById('add-group-expense-form');
    if (groupExpForm) {
      groupExpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('group-exp-title').value;
        const amount = parseFloat(document.getElementById('group-exp-amount').value);
        const paidBy = document.getElementById('group-exp-payer').value;

        if (title && !isNaN(amount) && paidBy) {
          this.groupExpenses.unshift({
            id: Date.now(),
            title,
            amount,
            paidBy,
            splitAmong: [...this.groupMembers]
          });
          this.save();
          this.renderGroupExpenses();
          this.calculateSettleUp();
          groupExpForm.reset();
        }
      });
    }

    // Export Button
    const exportBtn = document.getElementById('export-expenses-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportSummary());
    }
  }

  getTotalSpent() {
    return this.expenses.reduce((sum, item) => sum + item.amount, 0);
  }

  getCategoryTotals() {
    const totals = { Stay: 0, Food: 0, Transport: 0, Activities: 0, Misc: 0 };
    this.expenses.forEach(e => {
      if (totals[e.category] !== undefined) {
        totals[e.category] += e.amount;
      } else {
        totals.Misc += e.amount;
      }
    });
    return totals;
  }

  renderBudgetOverview() {
    const totalSpent = this.getTotalSpent();
    const balance = this.totalBudget - totalSpent;
    const percentUsed = Math.min(Math.round((totalSpent / this.totalBudget) * 100), 100);

    const budgetValEl = document.getElementById('budget-display-val');
    const spentValEl = document.getElementById('spent-display-val');
    const balanceValEl = document.getElementById('balance-display-val');
    const progressFill = document.getElementById('budget-progress-fill');
    const percentText = document.getElementById('budget-percent-text');

    if (budgetValEl) budgetValEl.textContent = `₹${this.totalBudget.toLocaleString('en-IN')}`;
    if (spentValEl) spentValEl.textContent = `₹${totalSpent.toLocaleString('en-IN')}`;
    if (balanceValEl) {
      balanceValEl.textContent = `₹${balance.toLocaleString('en-IN')}`;
      balanceValEl.style.color = balance < 0 ? '#EF4444' : '#10B981';
    }

    if (progressFill) {
      progressFill.style.width = `${percentUsed}%`;
      progressFill.className = 'progress-fill';
      if (percentUsed > 85) progressFill.classList.add('danger');
      else if (percentUsed > 65) progressFill.classList.add('warning');
    }

    if (percentText) percentText.textContent = `${percentUsed}% Budget Utilized`;
  }

  renderExpensesList() {
    const listEl = document.getElementById('personal-expense-list');
    if (!listEl) return;

    if (this.expenses.length === 0) {
      listEl.innerHTML = `<div style="text-align:center; padding: 24px; color: var(--text-muted);">No expenses recorded yet. Start tracking above!</div>`;
      return;
    }

    const catIcons = {
      Stay: { icon: '🏨', class: 'cat-stay' },
      Food: { icon: '🍽️', class: 'cat-food' },
      Transport: { icon: '🛵', class: 'cat-transport' },
      Activities: { icon: '🌊', class: 'cat-activities' },
      Misc: { icon: '🛍️', class: 'cat-misc' }
    };

    listEl.innerHTML = this.expenses.map(item => {
      const meta = catIcons[item.category] || catIcons.Misc;
      return `
        <div class="expense-item">
          <div class="exp-category-icon ${meta.class}">${meta.icon}</div>
          <div class="exp-details">
            <div class="exp-title">${item.title}</div>
            <div class="exp-sub">${item.category} • ${item.date}</div>
          </div>
          <div class="exp-amount">-₹${item.amount.toLocaleString('en-IN')}</div>
          <button class="delete-btn" onclick="tracker.deleteExpense(${item.id})" title="Delete">🗑️</button>
        </div>
      `;
    }).join('');
  }

  deleteExpense(id) {
    this.expenses = this.expenses.filter(item => item.id !== id);
    this.save();
    this.renderBudgetOverview();
    this.renderExpensesList();
    this.renderChart();
  }

  renderChart() {
    const totals = this.getCategoryTotals();
    const totalSpent = this.getTotalSpent() || 1;

    const colors = {
      Stay: '#8B5CF6',
      Food: '#F97316',
      Transport: '#06B6D4',
      Activities: '#10B981',
      Misc: '#EC4899'
    };

    const legendEl = document.getElementById('chart-legend');
    if (legendEl) {
      legendEl.innerHTML = Object.keys(totals).map(cat => {
        const pct = Math.round((totals[cat] / totalSpent) * 100);
        return `
          <div class="legend-item">
            <span><span class="dot" style="background:${colors[cat]}"></span>${cat}</span>
            <span style="font-weight:700">₹${totals[cat]} (${pct}%)</span>
          </div>
        `;
      }).join('');
    }

    // Draw SVG Donut
    const svgEl = document.getElementById('donut-svg');
    if (svgEl) {
      let cumulativePercent = 0;
      const circles = Object.keys(totals).map(cat => {
        const val = totals[cat];
        if (val === 0) return '';
        const pct = val / totalSpent;
        const strokeDasharray = `${pct * 283} 283`;
        const strokeDashoffset = -cumulativePercent * 283;
        cumulativePercent += pct;

        return `
          <circle r="45" cx="50" cy="50" fill="transparent"
            stroke="${colors[cat]}"
            stroke-width="10"
            stroke-dasharray="${strokeDasharray}"
            stroke-dashoffset="${strokeDashoffset}"
          />
        `;
      }).join('');

      svgEl.innerHTML = circles || `<circle r="45" cx="50" cy="50" fill="transparent" stroke="#334155" stroke-width="10" />`;
    }
  }

  // --- Group Splitter Logic ---
  renderGroupMembers() {
    const chipsEl = document.getElementById('group-members-chips');
    if (!chipsEl) return;
    chipsEl.innerHTML = this.groupMembers.map(m => `
      <span class="chip active">👤 ${m}</span>
    `).join('');

    this.updateGroupDropdowns();
  }

  updateGroupDropdowns() {
    const payerSelect = document.getElementById('group-exp-payer');
    if (payerSelect) {
      payerSelect.innerHTML = this.groupMembers.map(m => `
        <option value="${m}">${m}</option>
      `).join('');
    }
  }

  renderGroupExpenses() {
    const listEl = document.getElementById('group-expenses-list');
    if (!listEl) return;

    if (this.groupExpenses.length === 0) {
      listEl.innerHTML = `<div style="text-align:center; color:var(--text-muted); padding:16px;">No shared group expenses.</div>`;
      return;
    }

    listEl.innerHTML = this.groupExpenses.map(item => `
      <div class="expense-item">
        <div class="exp-category-icon cat-transport">👥</div>
        <div class="exp-details">
          <div class="exp-title">${item.title}</div>
          <div class="exp-sub">Paid by <strong>${item.paidBy}</strong> • Split among ${item.splitAmong.length} friends</div>
        </div>
        <div class="exp-amount" style="color:var(--secondary)">₹${item.amount.toLocaleString('en-IN')}</div>
        <button class="delete-btn" onclick="tracker.deleteGroupExpense(${item.id})">🗑️</button>
      </div>
    `).join('');
  }

  deleteGroupExpense(id) {
    this.groupExpenses = this.groupExpenses.filter(item => item.id !== id);
    this.save();
    this.renderGroupExpenses();
    this.calculateSettleUp();
  }

  calculateSettleUp() {
    const balances = {};
    this.groupMembers.forEach(m => balances[m] = 0);

    this.groupExpenses.forEach(exp => {
      const perPerson = exp.amount / exp.splitAmong.length;
      balances[exp.paidBy] += exp.amount;
      exp.splitAmong.forEach(m => {
        if (balances[m] !== undefined) {
          balances[m] -= perPerson;
        }
      });
    });

    // Debtors and Creditors calculation
    const debtors = [];
    const creditors = [];

    Object.keys(balances).forEach(m => {
      const amount = balances[m];
      if (amount < -1) debtors.push({ name: m, amount: -amount });
      else if (amount > 1) creditors.push({ name: m, amount: amount });
    });

    const transactions = [];
    let i = 0, j = 0;

    while (i < debtors.length && j < creditors.length) {
      const debtor = debtors[i];
      const creditor = creditors[j];
      const minAmount = Math.min(debtor.amount, creditor.amount);

      transactions.push({
        from: debtor.name,
        to: creditor.name,
        amount: Math.round(minAmount)
      });

      debtor.amount -= minAmount;
      creditor.amount -= minAmount;

      if (debtor.amount < 1) i++;
      if (creditor.amount < 1) j++;
    }

    const settleEl = document.getElementById('settle-up-summary');
    if (!settleEl) return;

    if (transactions.length === 0) {
      settleEl.innerHTML = `<div style="color: var(--primary); font-weight: 700;">✅ Everyone is completely settled up!</div>`;
    } else {
      settleEl.innerHTML = transactions.map(t => `
        <div class="settle-item">
          <span>🔴 <strong>${t.from}</strong> owes <strong>${t.to}</strong></span>
          <span style="margin-left:auto; color:var(--primary); font-weight:800;">₹${t.amount.toLocaleString('en-IN')}</span>
        </div>
      `).join('');
    }
  }

  exportSummary() {
    const total = this.getTotalSpent();
    let text = `✈️ *YATRAMITRA TRIP EXPENSE SUMMARY*\n`;
    text += `Total Trip Budget: ₹${this.totalBudget}\n`;
    text += `Total Spent: ₹${total}\n`;
    text += `Remaining: ₹${this.totalBudget - total}\n\n`;
    text += `*Personal Breakdown:*\n`;
    this.expenses.forEach(e => {
      text += `• ${e.title} [${e.category}]: ₹${e.amount}\n`;
    });

    text += `\n*Group Settle-Up Report:*\n`;
    const settleItems = document.querySelectorAll('#settle-up-summary .settle-item');
    settleItems.forEach(el => {
      text += `• ${el.textContent.trim().replace(/\s+/g, ' ')}\n`;
    });

    // Copy to clipboard or alert
    navigator.clipboard.writeText(text).then(() => {
      alert("✅ Trip Expense Summary copied to Clipboard! Paste directly into WhatsApp group.");
    }).catch(() => {
      alert(text);
    });
  }
}

// Global instance
let tracker;
document.addEventListener('DOMContentLoaded', () => {
  tracker = new ExpenseTracker();
});
