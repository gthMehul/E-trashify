/**
 * E-Trashify Main Application Controller
 * Handles Auth, Marketplace, Rewards, Disposal Requests, and AI Chatbot
 */

document.addEventListener('DOMContentLoaded', () => {
  updateUserHeaderState();
  initPageControllers();
  initChatbot();
});

// Toast Notification System
function showToast(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✔' : '⚠'}</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// User Header Sync
function updateUserHeaderState() {
  const user = window.db ? window.db.getUser() : null;
  if (!user) return;

  const pointsEl = document.getElementById('userCreditPoints');
  if (pointsEl) pointsEl.textContent = user.creditPoints;

  const userNameEl = document.getElementById('navUserName');
  if (userNameEl) userNameEl.textContent = user.name;

  const badgeEl = document.getElementById('userBadgeTitle');
  if (badgeEl) badgeEl.textContent = user.badgeTitle || "Eco Pioneer";

  const totalKgEl = document.getElementById('userTotalKg');
  if (totalKgEl) totalKgEl.textContent = user.totalRecycledKg;
}

// Page Specific Controllers
function initPageControllers() {
  // Check active page route
  const path = window.location.pathname;

  if (path.includes('marketplace.html')) {
    initMarketplacePage();
  } else if (path.includes('rewards.html')) {
    initRewardsPage();
  }
}

/* ==========================================================================
   MARKETPLACE CONTROLLER
   ========================================================================== */
let activeCategoryFilter = 'All';

function initMarketplacePage() {
  renderMarketplaceListings();

  // Category Filter Pill listeners
  const pills = document.querySelectorAll('.category-pills .pill-btn');
  pills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      pills.forEach(p => p.classList.remove('active'));
      e.target.classList.add('active');
      activeCategoryFilter = e.target.getAttribute('data-category');
      renderMarketplaceListings();
    });
  });

  // Search Bar listener
  const searchInput = document.getElementById('marketplaceSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderMarketplaceListings();
    });
  }

  // Create Listing Form Submit
  const createForm = document.getElementById('createListingForm');
  if (createForm) {
    createForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('listTitle').value;
      const category = document.getElementById('listCategory').value;
      const price = document.getElementById('listPrice').value;
      const condition = document.getElementById('listCondition').value;
      const description = document.getElementById('listDesc').value;
      const contactInfo = document.getElementById('listContact').value;
      const imageUrl = document.getElementById('listImage').value;

      window.db.addListing({
        title, category, price, condition, description, contactInfo, imageUrl
      });

      closeModal('createListingModal');
      createForm.reset();
      showToast("Marketplace listing published successfully!", 'success');
      renderMarketplaceListings();
    });
  }
}

function renderMarketplaceListings() {
  const container = document.getElementById('marketplaceGrid');
  if (!container) return;

  const listings = window.db.getListings();
  const searchInput = document.getElementById('marketplaceSearchInput');
  const query = searchInput ? searchInput.value.toLowerCase() : '';

  const filtered = listings.filter(item => {
    const matchesCat = activeCategoryFilter === 'All' || 
      (activeCategoryFilter === 'Free' ? item.isDonation : item.category === activeCategoryFilter);
    const matchesQuery = !query || 
      item.title.toLowerCase().includes(query) || 
      item.description.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: #94a3b8;">
        <h3>No Electronics Found</h3>
        <p>Try resetting filters or post your own reusable e-waste listing!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="glass-panel listing-card">
      <img src="${item.imageUrl}" alt="${item.title}" class="listing-thumb" onerror="this.src='https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80'">
      <div class="listing-body">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
          <span class="badge ${item.isDonation ? 'badge-amber' : 'badge-emerald'}">${item.category}</span>
          <span class="badge badge-cyan">${item.condition}</span>
        </div>
        <h4 class="listing-title">${item.title}</h4>
        <div class="listing-price ${item.isDonation ? 'free' : ''}">
          ${item.isDonation ? '🎁 FREE (Donation)' : '$' + item.price}
        </div>
        <p class="listing-desc">${item.description}</p>
        <div class="listing-footer">
          <span style="font-size:0.75rem; color:#94a3b8;">📍 ${item.location}</span>
          <button class="btn btn-primary btn-sm" onclick="openContactSellerModal('${item.id}')">Contact Seller</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openContactSellerModal(listingId) {
  const listings = window.db.getListings();
  const item = listings.find(l => l.id === listingId);
  if (!item) return;

  const modalBody = document.getElementById('contactSellerModalBody');
  if (modalBody) {
    modalBody.innerHTML = `
      <h3 style="margin-bottom:0.5rem;">${item.title}</h3>
      <p style="color:#94a3b8; font-size:0.9rem; margin-bottom:1.5rem;">Seller Contact Details:</p>
      <div style="background:rgba(255,255,255,0.05); padding:1rem; border-radius:12px; margin-bottom:1.5rem; border:1px solid var(--border-color);">
        <p style="font-weight:700; color:var(--primary-light); font-size:1.1rem; margin-bottom:0.4rem;">📞 Contact / Email:</p>
        <p style="font-size:1rem; color:#fff;">${item.contactInfo}</p>
      </div>
      <p style="font-size:0.8rem; color:#94a3b8;">Tip: Always meet in a safe public spot when purchasing or collecting second-hand electronics.</p>
    `;
  }
  openModal('contactSellerModal');
}

/* ==========================================================================
   REWARDS & PROFILE CONTROLLER
   ========================================================================== */
function initRewardsPage() {
  renderRewardsStore();
  renderTransactionLedger();
  renderDisposalHistory();

  // Disposal Weight input listener for real-time point preview
  const categorySelect = document.getElementById('dispCategory');
  const weightInput = document.getElementById('dispWeight');
  const previewBox = document.getElementById('pointCalcPreview');

  const updatePreview = () => {
    if (!categorySelect || !weightInput || !previewBox) return;
    const cat = categorySelect.value;
    const weight = parseFloat(weightInput.value) || 0;
    
    const rateMap = {
      "Circuit Boards": 60, "Laptops": 50, "Smartphones": 40, 
      "Batteries": 35, "Monitors & TVs": 25, "Large Appliances": 20, "Cable Wires": 15
    };
    const rate = rateMap[cat] || 25;
    const pts = Math.round(weight * rate);
    previewBox.textContent = `+${pts} Points`;
  };

  if (categorySelect && weightInput) {
    categorySelect.addEventListener('change', updatePreview);
    weightInput.addEventListener('input', updatePreview);
    updatePreview();
  }

  // Disposal Log Form submit
  const dispForm = document.getElementById('disposalLogForm');
  if (dispForm) {
    dispForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const yardSelect = document.getElementById('dispYardSelect');
      const category = document.getElementById('dispCategory').value;
      const weight = document.getElementById('dispWeight').value;

      const yardName = yardSelect ? yardSelect.options[yardSelect.selectedIndex].text : "Certified Recycling Center";

      const res = window.db.logDisposal({
        yardName, category, weightKg: weight
      });

      dispForm.reset();
      updateUserHeaderState();
      renderRewardsStore();
      renderTransactionLedger();
      renderDisposalHistory();
      closeModal('disposalLogModal');

      showToast(`Disposal Verified! You earned +${res.pointsEarned} Credit Points 🎉`, 'success');
    });
  }
}

function renderRewardsStore() {
  const container = document.getElementById('rewardsGrid');
  if (!container) return;

  const rewards = window.db.getRewards();
  const user = window.db.getUser();

  container.innerHTML = rewards.map(item => {
    const canAfford = user.creditPoints >= item.pointCost;
    return `
      <div class="glass-panel reward-card">
        <div class="reward-icon">🎁</div>
        <span class="badge badge-amber" style="margin-bottom:0.5rem;">${item.category}</span>
        <h4 style="margin-bottom:0.4rem; font-size:1.1rem;">${item.title}</h4>
        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">${item.description}</p>
        <div class="reward-cost">${item.pointCost} Points</div>
        <button 
          class="btn ${canAfford ? 'btn-gold' : 'btn-secondary'} btn-sm" 
          style="width:100%;"
          ${!canAfford ? 'disabled' : ''}
          onclick="handleRedeemReward('${item.id}')"
        >
          ${canAfford ? 'Redeem Voucher' : 'Need ' + (item.pointCost - user.creditPoints) + ' More Pts'}
        </button>
      </div>
    `;
  }).join('');
}

function handleRedeemReward(rewardId) {
  try {
    const res = window.db.redeemReward(rewardId);
    updateUserHeaderState();
    renderRewardsStore();
    renderTransactionLedger();

    // Show Voucher Reveal Modal
    const body = document.getElementById('voucherModalBody');
    if (body) {
      body.innerHTML = `
        <div style="text-align:center; padding:1rem;">
          <div style="font-size:3rem; margin-bottom:0.5rem;">🎉</div>
          <h2>Voucher Redeemed!</h2>
          <p style="color:#94a3b8; margin-bottom:1.5rem;">Your code for <b>${res.reward.title}</b> is ready:</p>
          <div style="background:rgba(16,185,129,0.15); border:2px dashed var(--primary-light); padding:1rem; border-radius:12px; font-family:monospace; font-size:1.5rem; font-weight:800; color:var(--primary-light); letter-spacing:0.1em; margin-bottom:1.5rem;">
            ${res.voucherCode}
          </div>
          <p style="font-size:0.8rem; color:#94a3b8;">Code has been saved to your account ledger.</p>
        </div>
      `;
    }
    openModal('voucherModal');
    showToast("Voucher redeemed successfully!", 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function renderTransactionLedger() {
  const container = document.getElementById('transactionLedgerBody');
  if (!container) return;

  const txs = window.db.getTransactions();
  if (txs.length === 0) {
    container.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#94a3b8;">No transactions logged yet.</td></tr>`;
    return;
  }

  container.innerHTML = txs.map(tx => `
    <tr>
      <td style="font-size:0.85rem; color:#94a3b8;">${tx.date}</td>
      <td style="font-weight:600;">${tx.description}</td>
      <td>
        <span class="badge ${tx.type === 'earned' ? 'badge-emerald' : 'badge-amber'}">
          ${tx.type === 'earned' ? 'Earned' : 'Redeemed'}
        </span>
      </td>
      <td style="font-weight:800; color:${tx.type === 'earned' ? 'var(--primary-light)' : 'var(--gold)'};">
        ${tx.type === 'earned' ? '+' : '-'}${tx.amount} Pts
      </td>
    </tr>
  `).join('');
}

function renderDisposalHistory() {
  const container = document.getElementById('disposalHistoryBody');
  if (!container) return;

  const disposals = window.db.getDisposals();
  if (disposals.length === 0) {
    container.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#94a3b8;">No disposal requests logged yet.</td></tr>`;
    return;
  }

  container.innerHTML = disposals.map(d => `
    <tr>
      <td style="font-size:0.85rem; color:#94a3b8;">${d.date}</td>
      <td style="font-weight:600;">${d.yardName}</td>
      <td><span class="badge badge-cyan">${d.category}</span></td>
      <td><b>${d.weightKg} kg</b></td>
      <td style="font-weight:800; color:var(--primary-light);">+${d.pointsEarned} Pts</td>
    </tr>
  `).join('');
}

/* ==========================================================================
   DISPOSAL MODAL HELPER
   ========================================================================== */
function openDisposalModal(yardId, yardName) {
  const modal = document.getElementById('disposalLogModal');
  if (!modal) {
    // If on homepage or marketplace, redirect to rewards page or open login modal
    window.location.href = 'rewards.html#disposal';
    return;
  }

  const yardSelect = document.getElementById('dispYardSelect');
  if (yardSelect && yardId) {
    // Set matching yard if exists, or append option
    let found = false;
    for (let i = 0; i < yardSelect.options.length; i++) {
      if (yardSelect.options[i].value === yardId) {
        yardSelect.selectedIndex = i;
        found = true;
        break;
      }
    }
    if (!found && yardName) {
      const opt = document.createElement('option');
      opt.value = yardId;
      opt.text = yardName;
      yardSelect.add(opt);
      yardSelect.value = yardId;
    }
  }

  openModal('disposalLogModal');
}

/* ==========================================================================
   AI RECYCLING CHATBOT ("E-EcoBot")
   ========================================================================== */
const CHATBOT_KNOWLEDGE = [
  {
    keywords: ["battery", "batteries", "lithium", "aaa", "aa", "power bank"],
    answer: "🔋 <b>Battery Recycling Guide:</b><br>Never throw lithium-ion or lead-acid batteries into general garbage as they pose severe fire hazards! Take them to certified depots like CleanVolt Depot. Earn ~35 points per kg!"
  },
  {
    keywords: ["laptop", "computer", "pc", "macbook", "ram", "cpu", "circuit board", "motherboard"],
    answer: "💻 <b>Laptops & Circuit Boards:</b><br>These contain high-value precious metals (gold, copper, silver). Wipe your personal data first! Disposal yields our highest reward tier: <b>50-60 points per kg</b>."
  },
  {
    keywords: ["phone", "smartphone", "iphone", "android", "tablet", "ipad"],
    answer: "📱 <b>Mobile Devices:</b><br>Phones can either be recycled for ~40 points/kg, or if still functional, listed on our <b>Second-Hand Marketplace</b> for extra cash or donation!"
  },
  {
    keywords: ["fridge", "washing machine", "microwave", "tv", "monitor", "television", "appliance"],
    answer: "📺 <b>Large Appliances & TVs:</b><br>Contains heavy plastics, glass, and copper wiring. You can earn 20-25 points/kg or use your points in the Rewards store to request a <b>Free Home Pickup Pass</b>!"
  },
  {
    keywords: ["point", "credit", "reward", "calc", "earn", "how points work"],
    answer: "⭐ <b>Credit Points Rules:</b><br>• Circuit Boards / Laptops: 50-60 pts/kg<br>• Smartphones & Devices: 40 pts/kg<br>• Batteries: 35 pts/kg<br>• Televisions & Appliances: 20-25 pts/kg<br>Points can be redeemed for gift vouchers, eco-coupons, or tree planting!"
  },
  {
    keywords: ["erase", "data", "privacy", "wipe", "security", "hard drive"],
    answer: "🔒 <b>Data Privacy Advisory:</b><br>Always perform a full factory reset or use DBAN software to wipe hard drives before handing over laptops, tablets, or smartphones to recycling centers."
  }
];

function initChatbot() {
  const trigger = document.getElementById('chatbotTrigger');
  const modal = document.getElementById('chatbotModal');
  const closeBtn = document.getElementById('chatbotClose');
  const sendBtn = document.getElementById('chatSendBtn');
  const inputEl = document.getElementById('chatInput');

  if (trigger && modal) {
    trigger.addEventListener('click', () => modal.classList.toggle('open'));
  }
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  }

  const handleSend = () => {
    if (!inputEl) return;
    const text = inputEl.value.trim();
    if (!text) return;

    appendChatMessage(text, 'user');
    inputEl.value = '';

    // Bot Thinking Response
    setTimeout(() => {
      const response = generateBotResponse(text);
      appendChatMessage(response, 'bot');
    }, 400);
  };

  if (sendBtn) sendBtn.addEventListener('click', handleSend);
  if (inputEl) {
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }

  // Quick Chips
  const chips = document.querySelectorAll('.chat-quick-replies .chip-btn');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.textContent;
      appendChatMessage(query, 'user');
      setTimeout(() => {
        const response = generateBotResponse(query);
        appendChatMessage(response, 'bot');
      }, 400);
    });
  });
}

function appendChatMessage(msg, sender) {
  const container = document.getElementById('chatbotMessages');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  bubble.innerHTML = msg;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function generateBotResponse(userMsg) {
  const lower = userMsg.toLowerCase();

  for (const item of CHATBOT_KNOWLEDGE) {
    if (item.keywords.some(kw => lower.includes(kw))) {
      return item.answer;
    }
  }

  return `🤖 <b>E-EcoBot Recycling Assistant:</b><br>E-waste includes discarded electronics like computers, phones, batteries, and cables. For safe disposal, locate a certified yard on our interactive map or earn credit points by logging your disposal under <b>Rewards</b>!`;
}

/* ==========================================================================
   MODAL UTILITIES
   ========================================================================== */
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('open');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open');
}
