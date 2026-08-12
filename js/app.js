// YatraMitra - Main Application Controller (Tabs, Search, Modal, Hostel Directory)

class YatraApp {
  constructor() {
    this.activeCategory = 'All';
    this.activeRegion = 'All';
    this.searchQuery = '';
    this.hostelFilterDest = 'All';
    this.hostelTypeFilter = 'All';

    this.init();
  }

  init() {
    this.bindTabNavigation();
    this.renderDestinations();
    this.renderHostelDirectory();
    this.renderStudentHacks();
    this.bindFiltersAndSearch();
  }

  bindTabNavigation() {
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab');

        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });
  }

  bindFiltersAndSearch() {
    // Search bar
    const searchInput = document.getElementById('dest-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderDestinations();
      });
    }

    // Category chips
    const catChips = document.querySelectorAll('.cat-chip');
    catChips.forEach(chip => {
      chip.addEventListener('click', () => {
        catChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.activeCategory = chip.getAttribute('data-cat');
        this.renderDestinations();
      });
    });

    // Region chips
    const regionChips = document.querySelectorAll('.region-chip');
    regionChips.forEach(chip => {
      chip.addEventListener('click', () => {
        regionChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.activeRegion = chip.getAttribute('data-region');
        this.renderDestinations();
      });
    });

    // Hostel Filters
    const hostelDestSelect = document.getElementById('hostel-filter-dest');
    if (hostelDestSelect) {
      // Populate destinations
      hostelDestSelect.innerHTML = `<option value="All">All Destinations</option>` + DESTINATIONS.map(d => `
        <option value="${d.id}">${d.name} (${d.state})</option>
      `).join('');

      hostelDestSelect.addEventListener('change', (e) => {
        this.hostelFilterDest = e.target.value;
        this.renderHostelDirectory();
      });
    }
  }

  getFilteredDestinations() {
    return DESTINATIONS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(this.searchQuery) ||
                            item.state.toLowerCase().includes(this.searchQuery) ||
                            item.tagline.toLowerCase().includes(this.searchQuery) ||
                            item.highlights.some(h => h.toLowerCase().includes(this.searchQuery));

      const matchesCat = this.activeCategory === 'All' || item.category.toLowerCase() === this.activeCategory.toLowerCase();
      const matchesRegion = this.activeRegion === 'All' || item.region.toLowerCase() === this.activeRegion.toLowerCase();

      return matchesSearch && matchesCat && matchesRegion;
    });
  }

  renderDestinations() {
    const grid = document.getElementById('destinations-grid');
    if (!grid) return;

    const filtered = this.getFilteredDestinations();

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding: 48px 20px; color: var(--text-muted);">
          <h3>No matching travel spots found!</h3>
          <p>Try clearing your search or picking a different category filter.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const badgeClass = item.category === 'Adventure' ? 'badge-adventure' :
                         item.category === 'Views' ? 'badge-views' :
                         item.category === 'Beaches' ? 'badge-beaches' : 'badge-heritage';

      return `
        <div class="dest-card">
          <div class="card-img-wrapper">
            <img src="${item.heroImg}" alt="${item.name}" class="card-img" loading="lazy">
            <div class="card-badges">
              <span class="badge-tag ${badgeClass}">${item.vibe}</span>
              <span class="badge-rating">★ ${item.rating}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="card-location">${item.state} • ${item.region} India</div>
            <h3 class="card-title">${item.name}</h3>
            <p class="card-desc">${item.tagline}</p>

            <div class="card-metrics">
              <div class="metric-item">
                <span class="metric-val">₹${item.avgBudgetPerDay}/day</span>
                <span class="metric-lbl">Avg Student Cost</span>
              </div>
              <div class="metric-item">
                <span class="metric-val">⚡ ${item.adventureScore}/10</span>
                <span class="metric-lbl">Thrill Index</span>
              </div>
            </div>

            <div class="card-footer">
              <button class="btn btn-primary btn-full" onclick="app.openDetailModal('${item.id}')">Explore & Hostels</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  renderHostelDirectory() {
    const container = document.getElementById('hostels-list-container');
    if (!container) return;

    let allHostels = [];
    DESTINATIONS.forEach(dest => {
      if (this.hostelFilterDest === 'All' || this.hostelFilterDest === dest.id) {
        dest.hostels.forEach(h => {
          allHostels.push({ ...h, destName: dest.name, destState: dest.state, destId: dest.id });
        });
      }
    });

    if (allHostels.length === 0) {
      container.innerHTML = `<div style="text-align:center; color:var(--text-muted); padding:32px;">No stays found for this destination filter.</div>`;
      return;
    }

    container.innerHTML = allHostels.map(h => `
      <div class="hostel-card">
        <img src="${h.image}" alt="${h.name}" class="hostel-img">
        <div class="hostel-info">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <div class="hostel-name">${h.name}</div>
              <div class="hostel-type-badge">📍 ${h.destName}, ${h.destState} • ${h.distance}</div>
            </div>
            <span class="badge-rating">★ ${h.rating}</span>
          </div>

          <div class="hostel-pricing">
            <div class="rate-box">
              <div class="rate-val">₹${h.dormRate}<span style="font-size:0.75rem; font-weight:400; color:var(--text-muted);">/night</span></div>
              <div class="rate-lbl">Dorm Bed</div>
            </div>
            <div class="rate-box">
              <div class="rate-val">₹${h.privateRate}<span style="font-size:0.75rem; font-weight:400; color:var(--text-muted);">/night</span></div>
              <div class="rate-lbl">Private Room</div>
            </div>
          </div>

          <div class="amenity-tags">
            ${h.amenities.map(a => `<span class="amenity-tag">✓ ${a}</span>`).join('')}
          </div>
        </div>
        <div>
          <button class="btn btn-outline btn-sm" onclick="app.openHostelContact('${h.name}', '${h.phone}')">📞 Call Hostel</button>
        </div>
      </div>
    `).join('');
  }

  renderStudentHacks() {
    const container = document.getElementById('student-hacks-grid');
    if (!container) return;

    container.innerHTML = STUDENT_HACKS.map(hack => `
      <div class="dest-card" style="padding: 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="badge-tag badge-adventure">${hack.tag}</span>
          <span style="font-size:1.2rem;">💡</span>
        </div>
        <h3 style="font-size:1.15rem; font-weight:800; color:var(--text-main); margin-bottom:8px;">${hack.title}</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.5;">${hack.description}</p>
      </div>
    `).join('');
  }

  openDetailModal(destId) {
    const dest = DESTINATIONS.find(d => d.id === destId);
    if (!dest) return;

    const modalBackdrop = document.getElementById('detail-modal');
    const modalWindow = document.getElementById('modal-window-content');
    if (!modalBackdrop || !modalWindow) return;

    modalWindow.innerHTML = `
      <button class="modal-close-btn" onclick="app.closeModal()">✕</button>
      <img src="${dest.heroImg}" alt="${dest.name}" class="modal-header-img">
      <div class="modal-content">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="badge-tag badge-views">${dest.vibe}</span>
          <span style="font-size:0.9rem; color:var(--secondary); font-weight:700;">📍 ${dest.state} (${dest.region} India)</span>
        </div>

        <h2 style="font-size:2rem; font-weight:800; color:var(--text-main); margin-bottom:6px;">${dest.name}</h2>
        <p style="color:var(--text-muted); font-size:1rem; margin-bottom:20px;">${dest.description}</p>

        <div style="background:rgba(15,23,42,0.6); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-color); margin-bottom:24px;">
          <h4 style="color:var(--primary); font-size:0.9rem; font-weight:700; margin-bottom:8px;">🚆 Nearest Transit & Connectivity</h4>
          <p style="font-size:0.85rem; color:var(--text-main);">${dest.nearestTransit}</p>
          <div style="margin-top:8px; font-size:0.85rem; color:var(--text-muted);">🗓️ <strong>Best Time to Visit:</strong> ${dest.bestMonths}</div>
        </div>

        <h3 style="font-size:1.2rem; font-weight:800; margin-bottom:12px; color:var(--text-main);">🔥 Must-Do Thrills & Views</h3>
        <ul style="display:flex; flex-direction:column; gap:8px; margin-bottom:24px; padding-left:20px; color:var(--text-muted); font-size:0.9rem;">
          ${dest.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>

        <h3 style="font-size:1.2rem; font-weight:800; margin-bottom:14px; color:var(--text-main);">🛏️ Student Hostels & Stays in ${dest.name}</h3>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${dest.hostels.map(h => `
            <div style="background:rgba(30,41,59,0.5); border:1px solid var(--border-color); padding:16px; border-radius:var(--radius-md); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <div>
                <div style="font-weight:800; font-size:1rem; color:var(--text-main);">${h.name}</div>
                <div style="font-size:0.8rem; color:var(--secondary);">${h.distance} • Safety Rating: ${h.safetyRating}</div>
                <div style="display:flex; gap:6px; margin-top:6px;">
                  ${h.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join('')}
                </div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:1.2rem; font-weight:800; color:var(--primary);">₹${h.dormRate}<span style="font-size:0.75rem; color:var(--text-muted);">/dorm</span></div>
                <div style="font-size:0.78rem; color:var(--text-muted);">₹${h.privateRate}/private</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    modalBackdrop.classList.add('open');
  }

  closeModal() {
    const modalBackdrop = document.getElementById('detail-modal');
    if (modalBackdrop) modalBackdrop.classList.remove('open');
  }

  openHostelContact(name, phone) {
    alert(`📞 Booking & Inquiry Desk for ${name}\nPhone: ${phone}\nTip: Mention you are a student traveler for potential off-peak discounts!`);
  }
}

let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new YatraApp();
});
