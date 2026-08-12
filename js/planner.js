// YatraMitra - Custom Itinerary Builder & Student Packing Checklist Engine

class TripPlanner {
  constructor() {
    this.checklist = JSON.parse(localStorage.getItem('ym_packing_checklist')) || [
      { id: 1, text: 'Student ID Card (Original + Xerox for Concessions)', checked: true },
      { id: 2, text: 'Powerbank 20,000mAh & Fast Charger', checked: true },
      { id: 3, text: 'First Aid & Altitude/Motion Sickness Pills', checked: true },
      { id: 4, text: 'Buffer Cash (₹1,500 for emergency places without UPI)', checked: false },
      { id: 5, text: 'Quick Dry Towel & Rain Poncho', checked: false },
      { id: 6, text: 'Reusable Water Bottle & Electrolyte Packets', checked: false }
    ];

    this.customPlan = JSON.parse(localStorage.getItem('ym_custom_itinerary')) || [
      { day: 1, title: 'Arrival & Local Sightseeing', cost: 800, notes: 'Rent moped, explore street food markets & sunset point' },
      { day: 2, title: 'Trek & Adventure Activity', cost: 1400, notes: 'Early morning trek start, waterfall bath & bonfire night' },
      { day: 3, title: 'Cafes, Souvenirs & Departure', cost: 600, notes: 'Buy local spices/t-shirts, pack & board evening bus' }
    ];

    this.init();
  }

  init() {
    this.renderPrebuiltItineraries();
    this.renderCustomPlan();
    this.renderChecklist();
    this.bindEvents();
  }

  save() {
    localStorage.setItem('ym_packing_checklist', JSON.stringify(this.checklist));
    localStorage.setItem('ym_custom_itinerary', JSON.stringify(this.customPlan));
  }

  bindEvents() {
    // Add Item to Checklist
    const addChecklistBtn = document.getElementById('add-checklist-btn');
    if (addChecklistBtn) {
      addChecklistBtn.addEventListener('click', () => {
        const input = document.getElementById('checklist-input');
        const text = input.value.trim();
        if (text) {
          this.checklist.push({ id: Date.now(), text, checked: false });
          this.save();
          this.renderChecklist();
          input.value = '';
        }
      });
    }

    // Add Day to Custom Plan
    const addDayBtn = document.getElementById('add-day-btn');
    if (addDayBtn) {
      addDayBtn.addEventListener('click', () => {
        const title = document.getElementById('plan-title-input').value;
        const cost = parseFloat(document.getElementById('plan-cost-input').value) || 0;
        const notes = document.getElementById('plan-notes-input').value;

        if (title) {
          const newDay = this.customPlan.length + 1;
          this.customPlan.push({ day: newDay, title, cost, notes });
          this.save();
          this.renderCustomPlan();
          
          document.getElementById('plan-title-input').value = '';
          document.getElementById('plan-cost-input').value = '';
          document.getElementById('plan-notes-input').value = '';
        }
      });
    }
  }

  renderPrebuiltItineraries() {
    const container = document.getElementById('prebuilt-itineraries-grid');
    if (!container) return;

    container.innerHTML = PREBUILT_ITINERARIES.map(plan => `
      <div class="dest-card" style="padding: 20px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <h3 style="font-size:1.2rem; font-weight:800; color:var(--text-main);">${plan.title}</h3>
          <span class="badge-tag badge-adventure">Est. ₹${plan.estBudget}</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:16px;">
          ${plan.days.map(d => `
            <div style="background:rgba(15,23,42,0.6); border:1px solid var(--border-color); padding:12px; border-radius:var(--radius-md);">
              <div style="font-weight:700; color:var(--secondary); font-size:0.85rem; margin-bottom:4px;">DAY ${d.day}: ${d.heading}</div>
              <ul style="padding-left:18px; font-size:0.82rem; color:var(--text-muted);">
                ${d.activities.map(act => `<li>${act}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
        <button class="btn btn-outline btn-full btn-sm" onclick="planner.adoptPlan('${plan.id}')">➕ Adopt This Itinerary</button>
      </div>
    `).join('');
  }

  adoptPlan(planId) {
    const plan = PREBUILT_ITINERARIES.find(p => p.id === planId);
    if (!plan) return;

    this.customPlan = plan.days.map(d => ({
      day: d.day,
      title: d.heading,
      cost: Math.round(plan.estBudget / plan.days.length),
      notes: d.activities.join('; ')
    }));
    this.save();
    this.renderCustomPlan();
    alert(`✅ Adopted "${plan.title}" into your Custom Itinerary Builder below!`);
  }

  renderCustomPlan() {
    const container = document.getElementById('custom-itinerary-list');
    const totalEstEl = document.getElementById('custom-plan-total-est');
    if (!container) return;

    if (this.customPlan.length === 0) {
      container.innerHTML = `<div style="text-align:center; color:var(--text-muted); padding:20px;">No days added yet. Build your itinerary above!</div>`;
      if (totalEstEl) totalEstEl.textContent = '₹0';
      return;
    }

    let totalEst = 0;
    container.innerHTML = this.customPlan.map((d, index) => {
      totalEst += d.cost;
      return `
        <div class="expense-item" style="align-items:flex-start; padding:16px;">
          <div class="exp-category-icon cat-activities">D${index + 1}</div>
          <div class="exp-details">
            <div class="exp-title">${d.title}</div>
            <div class="exp-sub" style="margin-top:4px;">${d.notes || 'No extra notes.'}</div>
          </div>
          <div style="text-align:right;">
            <div class="exp-amount" style="color:var(--primary)">₹${d.cost}</div>
            <button class="delete-btn" onclick="planner.deletePlanDay(${index})" style="margin-top:4px;">🗑️ Remove</button>
          </div>
        </div>
      `;
    }).join('');

    if (totalEstEl) totalEstEl.textContent = `₹${totalEst.toLocaleString('en-IN')}`;
  }

  deletePlanDay(index) {
    this.customPlan.splice(index, 1);
    this.save();
    this.renderCustomPlan();
  }

  renderChecklist() {
    const container = document.getElementById('packing-checklist-items');
    if (!container) return;

    container.innerHTML = this.checklist.map(item => `
      <div style="display:flex; align-items:center; justify-content:space-between; background:rgba(15,23,42,0.6); padding:10px 14px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
        <label style="display:flex; align-items:center; gap:10px; font-size:0.9rem; cursor:pointer; color: ${item.checked ? 'var(--text-muted)' : 'var(--text-main)'}; text-decoration: ${item.checked ? 'line-through' : 'none'};">
          <input type="checkbox" ${item.checked ? 'checked' : ''} onchange="planner.toggleChecklist(${item.id})" style="width:16px; height:16px; accent-color:var(--primary);">
          ${item.text}
        </label>
        <button class="delete-btn" onclick="planner.deleteChecklistItem(${item.id})">🗑️</button>
      </div>
    `).join('');
  }

  toggleChecklist(id) {
    const item = this.checklist.find(i => i.id === id);
    if (item) {
      item.checked = !item.checked;
      this.save();
      this.renderChecklist();
    }
  }

  deleteChecklistItem(id) {
    this.checklist = this.checklist.filter(i => i.id !== id);
    this.save();
    this.renderChecklist();
  }
}

let planner;
document.addEventListener('DOMContentLoaded', () => {
  planner = new TripPlanner();
});
