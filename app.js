(() => {
  'use strict';

  const STORAGE_KEY = 'axolotl_finance_v1';
  const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const MONTHS_FULL = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  // Built-in crisp SVG icons matching reference design
  const ICONS_SVG = {
    utensils: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 7H5a2 2 0 0 1 0-4h12v2h2V3a2 2 0 0 0-2-2H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm-3 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 11l1.5-4.5h11L19 11H5z"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.41 11.58l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .59 1.42l9 9a2 2 0 0 0 2.82 0l7-7a2 2 0 0 0 0-2.84zM7.5 9A1.5 1.5 0 1 1 9 7.5 1.5 1.5 0 0 1 7.5 9z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/></svg>',
    coin: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9"/><path fill="#fff" opacity="0.9" d="M12 7a1 1 0 0 1 1 1v.2c1.18.23 2 1.04 2 2.13h-1.8c0-.46-.47-.8-1.2-.8-.68 0-1.15.29-1.15.72 0 .41.36.64 1.38.86 1.56.34 2.77.88 2.77 2.38 0 1.13-.77 1.98-2 2.24V16a1 1 0 1 1-2 0v-.24c-1.33-.24-2.2-1.12-2.2-2.32h1.8c0 .57.54.96 1.4.96.76 0 1.25-.31 1.25-.78 0-.48-.43-.72-1.56-.97-1.46-.33-2.59-.88-2.59-2.29 0-1.08.77-1.87 1.9-2.13V8a1 1 0 0 1 1-1z"/></svg>',
    sparkles: '✨',
    game: '🎮',
    book: '📚',
    heart: '💖',
    coffee: '🧋',
    home: '🏠',
    music: '🎧',
    phone: '📱'
  };

  const ICON_CHOICES = ['utensils', 'cart', 'car', 'tag', 'wallet', 'gift', 'coin', 'coffee', 'game', 'book', 'phone', 'home', 'heart', 'music', 'sparkles'];
  const COLOR_CHOICES = ['#5d8ef7', '#f78d8d', '#f9cf74', '#b196f5', '#78b482', '#64b7d6', '#f79c6e', '#e586c1'];

  // Exact initial seed state matching Dasbor Keuangan Axolotl Pastel.png:
  // Saldo Saat Ini = Rp 250.000
  // Pemasukan Des 2026 = Rp 750.000
  // Pengeluaran Des 2026 = Rp 500.000 (Makan & Minum 40%, Transportasi 30%, Belanja 20%, Lainnya 10%)
  // Top 3 recent rows: Makan Siang (-15.000), Belanja (-32.000), Uang Jajan (+50.000)
  function createDefaultState() {
    return {
      profile: {
        name: '',
        subtitle: 'Ayo catat pengeluaran hari ini ✨',
        monthlyBudget: 600000
      },
      activeMonth: '2026-12',
      notificationsRead: false,
      categories: [
        { id: 'cat-makan', name: 'Makan & Minum', type: 'expense', color: '#5d8ef7', rowColor: '#7cb382', icon: 'utensils', budget: 250000 },
        { id: 'cat-transport', name: 'Transportasi', type: 'expense', color: '#f78d8d', rowColor: '#f78d8d', icon: 'car', budget: 180000 },
        { id: 'cat-belanja', name: 'Belanja', type: 'expense', color: '#f9cf74', rowColor: '#5f99ec', icon: 'cart', budget: 150000 },
        { id: 'cat-lainnya', name: 'Lainnya', type: 'expense', color: '#b196f5', rowColor: '#9b86ea', icon: 'tag', budget: 100000 },
        { id: 'cat-jajan', name: 'Uang Jajan', type: 'income', color: '#78b482', rowColor: '#7cb382', icon: 'wallet', budget: 0 },
        { id: 'cat-bonus', name: 'Bonus & Hadiah', type: 'income', color: '#64b7d6', rowColor: '#64b7d6', icon: 'gift', budget: 0 }
      ],
      transactions: [
        { id: 'tx-1', type: 'expense', title: 'Makan Siang', amount: 15000, categoryId: 'cat-makan', date: '2026-12-13', time: '12:30', note: 'Nasi ayam & es teh' },
        { id: 'tx-2', type: 'expense', title: 'Belanja', amount: 32000, categoryId: 'cat-belanja', date: '2026-12-13', time: '10:15', note: 'Kebutuhan harian' },
        { id: 'tx-3', type: 'income', title: 'Uang Jajan', amount: 50000, categoryId: 'cat-jajan', date: '2026-12-13', time: '08:00', note: 'Uang saku harian' },
        { id: 'tx-4', type: 'expense', title: 'Isi Bensin & Ojek', amount: 90000, categoryId: 'cat-transport', date: '2026-12-11', time: '07:45', note: 'Perjalanan minggu ini' },
        { id: 'tx-5', type: 'expense', title: 'Kopi & Snack', amount: 45000, categoryId: 'cat-makan', date: '2026-12-10', time: '15:20', note: 'Nongkrong santai' },
        { id: 'tx-6', type: 'income', title: 'Bonus Proyek', amount: 200000, categoryId: 'cat-bonus', date: '2026-12-07', time: '16:00', note: 'Tambahan pemasukan' },
        { id: 'tx-7', type: 'expense', title: 'Alat Tulis', amount: 68000, categoryId: 'cat-belanja', date: '2026-12-06', time: '14:00', note: 'Buku catatan & pulpen' },
        { id: 'tx-8', type: 'expense', title: 'Makan Malam', amount: 140000, categoryId: 'cat-makan', date: '2026-12-05', time: '19:00', note: 'Makan bersama' },
        { id: 'tx-9', type: 'expense', title: 'Ongkos & Parkir', amount: 60000, categoryId: 'cat-transport', date: '2026-12-04', time: '17:10', note: 'Transportasi mingguan' },
        { id: 'tx-10', type: 'expense', title: 'Paket Data', amount: 50000, categoryId: 'cat-lainnya', date: '2026-12-02', time: '11:00', note: 'Kuota bulanan' },
        { id: 'tx-11', type: 'income', title: 'Uang Saku Bulanan', amount: 500000, categoryId: 'cat-jajan', date: '2026-12-01', time: '09:00', note: 'Anggaran awal bulan' }
      ]
    };
  }

  let state = loadState();
  let currentView = 'beranda';
  let reportFilterType = 'all';
  let reportMonth = state.activeMonth || '2026-12';
  let modalTxType = 'expense';
  let modalCatType = 'expense';
  let selectedCatIcon = 'tag';
  let selectedCatColor = COLOR_CHOICES[0];
  let confirmCallback = null;
  let deferredInstallPrompt = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.categories)) {
        return createDefaultState();
      }
      return parsed;
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Utilities
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRp(num, withSpace = true) {
    const val = Math.round(Math.abs(Number(num) || 0));
    const formatted = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return withSpace ? `Rp ${formatted}` : `Rp${formatted}`;
  }

  function formatTxDate(dateStr, timeStr) {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-').map(Number);
    const mName = MONTHS_ID[(m || 1) - 1] || '';
    const cleanTime = timeStr || '00:00';
    return `${d} ${mName} ${y} • ${cleanTime}`;
  }

  function renderIconContent(iconKey) {
    return ICONS_SVG[iconKey] || ICONS_SVG.tag;
  }

  function getCategory(catId) {
    return state.categories.find((c) => c.id === catId) || {
      id: 'unknown',
      name: 'Lainnya',
      type: 'expense',
      color: '#b196f5',
      rowColor: '#9b86ea',
      icon: 'tag',
      budget: 0
    };
  }

  function sortTransactionsDesc(list) {
    return [...list].sort((a, b) => {
      const ka = `${a.date || '0000-00-00'}T${a.time || '00:00'}`;
      const kb = `${b.date || '0000-00-00'}T${b.time || '00:00'}`;
      if (kb !== ka) return kb.localeCompare(ka);
      return String(b.id).localeCompare(String(a.id));
    });
  }

  function getTotals(txList) {
    let income = 0;
    let expense = 0;
    txList.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') income += amt;
      else expense += amt;
    });
    return { income, expense, balance: income - expense };
  }

  function getAvailableMonths() {
    const months = new Set([state.activeMonth || '2026-12']);
    state.transactions.forEach((tx) => {
      if (tx.date && tx.date.length >= 7) months.add(tx.date.slice(0, 7));
    });
    return [...months].sort((a, b) => b.localeCompare(a));
  }

  function formatMonthLabel(ym) {
    if (ym === 'all') return 'Semua Bulan';
    const [y, m] = ym.split('-').map(Number);
    return `${MONTHS_FULL[(m || 1) - 1]} ${y}`;
  }

  function showToast(message, type = 'default') {
    const wrap = document.getElementById('toastWrap');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.22s ease';
      setTimeout(() => el.remove(), 240);
    }, 2600);
  }

  // Navigation
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${viewName}`);
    });
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });
    document.getElementById('notifPopover').hidden = true;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Pie Chart Renderer (pure SVG, interactive tooltips)
  function renderPieChart(svgId, legendId, txList, tooltipEl = null) {
    const svg = document.getElementById(svgId);
    const legend = document.getElementById(legendId);
    if (!svg || !legend) return;

    const expenses = txList.filter((t) => t.type === 'expense');
    const total = expenses.reduce((acc, t) => acc + (Number(t.amount) || 0), 0);

    if (total <= 0) {
      svg.innerHTML = `<circle cx="90" cy="90" r="76" fill="#edf2ff" stroke="#ffffff" stroke-width="3"/>
        <text x="90" y="94" text-anchor="middle" fill="#8b95be" font-size="13" font-weight="700">Belum ada</text>`;
      legend.innerHTML = `<li style="justify-content:center;color:#8d96be;">Belum ada pengeluaran</li>`;
      return;
    }

    const grouped = new Map();
    expenses.forEach((tx) => {
      const cat = getCategory(tx.categoryId);
      const prev = grouped.get(cat.id) || { name: cat.name, color: cat.color, amount: 0 };
      prev.amount += Number(tx.amount) || 0;
      grouped.set(cat.id, prev);
    });

    const items = [...grouped.values()].sort((a, b) => b.amount - a.amount);
    const cx = 90, cy = 90, r = 78;
    let startAngle = -Math.PI / 2;
    let paths = '';

    items.forEach((item, idx) => {
      const sliceRatio = item.amount / total;
      const pct = Math.round(sliceRatio * 100);
      if (items.length === 1) {
        paths += `<circle class="pie-slice" cx="${cx}" cy="${cy}" r="${r}" fill="${item.color}" stroke="#ffffff" stroke-width="2.5" data-name="${escapeHtml(item.name)}" data-amt="${item.amount}" data-pct="${pct}"/>`;
      } else {
        const angle = sliceRatio * Math.PI * 2;
        const endAngle = startAngle + angle;
        const x1 = cx + r * Math.cos(startAngle);
        const y1 = cy + r * Math.sin(startAngle);
        const x2 = cx + r * Math.cos(endAngle);
        const y2 = cy + r * Math.sin(endAngle);
        const largeArc = angle > Math.PI ? 1 : 0;
        const d = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
        paths += `<path class="pie-slice" d="${d}" fill="${item.color}" stroke="#ffffff" stroke-width="2.6" data-name="${escapeHtml(item.name)}" data-amt="${item.amount}" data-pct="${pct}" data-idx="${idx}"/>`;
        startAngle = endAngle;
      }
    });

    svg.innerHTML = paths;

    if (tooltipEl) {
      svg.querySelectorAll('.pie-slice').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          tooltipEl.hidden = false;
          tooltipEl.textContent = `${el.dataset.name}: ${formatRp(el.dataset.amt)} (${el.dataset.pct}%)`;
        });
        el.addEventListener('mouseleave', () => {
          tooltipEl.hidden = true;
        });
      });
    }

    legend.innerHTML = items.map((item) => {
      const pct = Math.round((item.amount / total) * 100);
      return `<li>
        <span class="legend-left">
          <span class="dot" style="background:${escapeHtml(item.color)}"></span>
          <span title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span>
        </span>
        <span class="legend-pct">${pct}%</span>
      </li>`;
    }).join('');
  }

  // Bar Chart Renderer for Laporan
  function renderBarChart(txList) {
    const svg = document.getElementById('barChartSvg');
    if (!svg) return;

    // Group last 6 dates that have data (or current month weeks)
    const buckets = [];
    if (reportMonth === 'all') {
      const months = getAvailableMonths().slice(0, 6).reverse();
      months.forEach((ym) => {
        const sub = state.transactions.filter((t) => (t.date || '').startsWith(ym));
        const tot = getTotals(sub);
        const mIdx = Number(ym.split('-')[1]) - 1;
        buckets.push({ label: MONTHS_ID[mIdx] || ym, income: tot.income, expense: tot.expense });
      });
    } else {
      const weekTotals = [
        { label: 'Mgg 1', income: 0, expense: 0 },
        { label: 'Mgg 2', income: 0, expense: 0 },
        { label: 'Mgg 3', income: 0, expense: 0 },
        { label: 'Mgg 4', income: 0, expense: 0 }
      ];
      txList.forEach((tx) => {
        const day = Number((tx.date || '2026-12-01').split('-')[2]) || 1;
        const idx = Math.min(3, Math.floor((day - 1) / 7));
        if (tx.type === 'income') weekTotals[idx].income += Number(tx.amount) || 0;
        else weekTotals[idx].expense += Number(tx.amount) || 0;
      });
      buckets.push(...weekTotals);
    }

    const maxVal = Math.max(100000, ...buckets.map((b) => Math.max(b.income, b.expense)));
    const W = 600, H = 220, padL = 58, padR = 20, padT = 18, padB = 36;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const step = chartW / Math.max(1, buckets.length);
    const barW = Math.min(34, step * 0.28);

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (chartH / 4) * i;
      const val = Math.round(maxVal * (1 - i / 4) / 1000);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e3e9ff" stroke-dasharray="4 4"/>
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#828cb8" font-size="11" font-weight="700">${val}rb</text>`;
    }

    let bars = '';
    buckets.forEach((b, i) => {
      const cx = padL + step * i + step / 2;
      const ih = (b.income / maxVal) * chartH;
      const eh = (b.expense / maxVal) * chartH;
      bars += `
        <rect x="${(cx - barW - 3).toFixed(1)}" y="${(padT + chartH - ih).toFixed(1)}" width="${barW}" height="${Math.max(0, ih).toFixed(1)}" rx="7" fill="#7cb382">
          <title>${escapeHtml(b.label)} — Pemasukan: ${formatRp(b.income)}</title>
        </rect>
        <rect x="${(cx + 3).toFixed(1)}" y="${(padT + chartH - eh).toFixed(1)}" width="${barW}" height="${Math.max(0, eh).toFixed(1)}" rx="7" fill="#f58c8b">
          <title>${escapeHtml(b.label)} — Pengeluaran: ${formatRp(b.expense)}</title>
        </rect>
        <text x="${cx}" y="${H - 12}" text-anchor="middle" fill="#5b6491" font-size="12" font-weight="700">${escapeHtml(b.label)}</text>`;
    });

    svg.innerHTML = grid + bars;
  }

  // Notifications Builder
  function buildNotifications() {
    const notes = [];
    const monthTxs = state.transactions.filter((t) => (t.date || '').startsWith(state.activeMonth || '2026-12'));
    const { income, expense } = getTotals(monthTxs);
    const budget = Number(state.profile.monthlyBudget) || 0;

    if (budget > 0) {
      const ratio = expense / budget;
      if (ratio >= 1) {
        notes.push({ kind: 'warn', text: `Pengeluaran bulan ini (${formatRp(expense)}) sudah melewati batas anggaran ${formatRp(budget)}!` });
      } else if (ratio >= 0.8) {
        notes.push({ kind: 'warn', text: `Perhatian: ${Math.round(ratio * 100)}% dari anggaran bulanan (${formatRp(budget)}) sudah terpakai.` });
      } else {
        notes.push({ kind: 'good', text: `Mantap! Sisa anggaran bulan ini masih ${formatRp(budget - expense)}.` });
      }
    }

    if (income > expense) {
      notes.push({ kind: 'good', text: `Saldo bulan ini positif +${formatRp(income - expense)}. Terus jaga ritmenya! ✨` });
    } else if (expense > income) {
      notes.push({ kind: 'warn', text: `Pengeluaran melebihi pemasukan sebesar ${formatRp(expense - income)}.` });
    }

    notes.push({ kind: 'info', text: 'Jangan lupa catat transaksi harianmu agar laporan bulanan selalu akurat.' });
    return notes;
  }

  function renderNotifications() {
    const notes = buildNotifications();
    const list = document.getElementById('notifList');
    const dot1 = document.getElementById('bellDot');
    const dot2 = document.getElementById('mobileBellDot');

    const hasUnread = !state.notificationsRead && notes.some((n) => n.kind === 'warn' || n.kind === 'good');
    dot1.hidden = !hasUnread;
    dot2.hidden = !hasUnread;

    if (!notes.length) {
      list.innerHTML = '<div class="notif-empty">Belum ada notifikasi baru</div>';
      return;
    }
    list.innerHTML = notes.map((n) => `<div class="notif-item ${escapeHtml(n.kind)}">${escapeHtml(n.text)}</div>`).join('');
  }

  // Render Beranda
  function renderBeranda() {
    const name = (state.profile.name || '').trim();
    document.getElementById('greetingTitle').textContent = name ? `Halo, ${name}!` : 'Halo!';
    document.getElementById('greetingSubtitle').textContent = state.profile.subtitle || 'Ayo catat pengeluaran hari ini ✨';

    const allTotals = getTotals(state.transactions);
    const activeYm = state.activeMonth || '2026-12';
    const monthTxs = state.transactions.filter((t) => (t.date || '').startsWith(activeYm));
    const mTotals = getTotals(monthTxs);

    document.getElementById('saldoTotal').textContent = formatRp(allTotals.balance);
    document.getElementById('sumIncome').textContent = formatRp(mTotals.income);
    document.getElementById('sumExpense').textContent = formatRp(mTotals.expense);
    document.getElementById('sumBalance').textContent = formatRp(mTotals.balance);

    // Recent 3 transactions
    const recent = sortTransactionsDesc(state.transactions).slice(0, 3);
    const listEl = document.getElementById('recentTxList');
    if (!recent.length) {
      listEl.innerHTML = '<div class="empty-state">Belum ada transaksi. Yuk tambah yang pertama! ✨</div>';
    } else {
      listEl.innerHTML = recent.map((tx) => {
        const cat = getCategory(tx.categoryId);
        const bg = cat.rowColor || cat.color || '#7cb382';
        const isInc = tx.type === 'income';
        const sign = isInc ? '+' : '-';
        return `<div class="tx-row" data-edit-tx="${escapeHtml(tx.id)}">
          <div class="tx-icon-circle" style="background:${escapeHtml(bg)}">${renderIconContent(cat.icon)}</div>
          <div class="tx-meta">
            <div class="tx-title">${escapeHtml(tx.title)}</div>
            <div class="tx-date">${escapeHtml(formatTxDate(tx.date, tx.time))}</div>
          </div>
          <div class="tx-amount ${isInc ? 'income' : 'expense'}">${sign} ${formatRp(tx.amount, false)}</div>
        </div>`;
      }).join('');
    }

    renderPieChart('pieChartSvg', 'pieLegend', monthTxs, document.getElementById('pieTooltip'));
  }

  // Render Laporan
  function renderLaporan() {
    const monthSel = document.getElementById('reportMonthFilter');
    const months = getAvailableMonths();
    monthSel.innerHTML = months.map((ym) => `<option value="${ym}">${formatMonthLabel(ym)}</option>`).join('') +
      `<option value="all">Semua Bulan</option>`;
    if (!months.includes(reportMonth) && reportMonth !== 'all') {
      reportMonth = months[0] || 'all';
    }
    monthSel.value = reportMonth;

    // Category filter dropdown
    const catFilter = document.getElementById('categoryFilter');
    const prevCat = catFilter.value || 'all';
    catFilter.innerHTML = '<option value="all">Semua Kategori</option>' +
      state.categories.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('');
    if ([...catFilter.options].some((o) => o.value === prevCat)) catFilter.value = prevCat;

    const monthTxs = reportMonth === 'all'
      ? state.transactions
      : state.transactions.filter((t) => (t.date || '').startsWith(reportMonth));

    const totals = getTotals(monthTxs);
    const ratio = totals.income > 0 ? Math.max(0, Math.round(((totals.income - totals.expense) / totals.income) * 100)) : 0;

    document.getElementById('repIncome').textContent = formatRp(totals.income);
    document.getElementById('repExpense').textContent = formatRp(totals.expense);
    document.getElementById('repBalance').textContent = formatRp(totals.balance);
    document.getElementById('repRatio').textContent = `${ratio}%`;

    renderBarChart(monthTxs);
    renderPieChart('reportPieSvg', 'reportPieLegend', monthTxs);

    const searchQ = (document.getElementById('txSearch').value || '').trim().toLowerCase();
    const chosenCat = catFilter.value;

    const filtered = sortTransactionsDesc(monthTxs).filter((tx) => {
      if (reportFilterType !== 'all' && tx.type !== reportFilterType) return false;
      if (chosenCat !== 'all' && tx.categoryId !== chosenCat) return false;
      if (searchQ) {
        const catName = getCategory(tx.categoryId).name.toLowerCase();
        const hay = `${tx.title} ${tx.note || ''} ${catName}`.toLowerCase();
        if (!hay.includes(searchQ)) return false;
      }
      return true;
    });

    const fullList = document.getElementById('fullTxList');
    if (!filtered.length) {
      fullList.innerHTML = '<div class="empty-state">Tidak ada transaksi yang cocok dengan filter ini.</div>';
      return;
    }

    fullList.innerHTML = filtered.map((tx) => {
      const cat = getCategory(tx.categoryId);
      const isInc = tx.type === 'income';
      return `<div class="tx-row" data-edit-tx="${escapeHtml(tx.id)}">
        <div class="tx-icon-circle" style="background:${escapeHtml(cat.rowColor || cat.color)}">${renderIconContent(cat.icon)}</div>
        <div class="tx-meta">
          <div class="tx-title">${escapeHtml(tx.title)}</div>
          <div class="tx-date">${escapeHtml(cat.name)} • ${escapeHtml(formatTxDate(tx.date, tx.time))}${tx.note ? ` • ${escapeHtml(tx.note)}` : ''}</div>
        </div>
        <div class="tx-amount ${isInc ? 'income' : 'expense'}">${isInc ? '+' : '-'} ${formatRp(tx.amount, false)}</div>
        <div class="tx-row-actions">
          <button type="button" class="mini-icon-btn" data-edit-tx="${escapeHtml(tx.id)}" title="Edit" aria-label="Edit transaksi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </button>
          <button type="button" class="mini-icon-btn del" data-del-tx="${escapeHtml(tx.id)}" title="Hapus" aria-label="Hapus transaksi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
          </button>
        </div>
      </div>`;
    }).join('');
  }

  // Render Kategori
  function renderKategori() {
    const activeYm = state.activeMonth || '2026-12';
    const monthTxs = state.transactions.filter((t) => (t.date || '').startsWith(activeYm));

    function cardHtml(cat) {
      const catTxs = monthTxs.filter((t) => t.categoryId === cat.id);
      const total = catTxs.reduce((acc, t) => acc + (Number(t.amount) || 0), 0);
      const budget = Number(cat.budget) || 0;
      const pct = budget > 0 ? Math.min(100, Math.round((total / budget) * 100)) : 0;
      const barColor = pct >= 95 ? '#e56a71' : pct >= 75 ? '#f5b042' : cat.color;

      return `<div class="glass-card cat-card">
        <div class="cat-card-top">
          <div class="tx-icon-circle" style="background:${escapeHtml(cat.color)}">${renderIconContent(cat.icon)}</div>
          <div class="cat-card-info">
            <h4>${escapeHtml(cat.name)}</h4>
            <span>${catTxs.length} transaksi bulan ini</span>
          </div>
          <button type="button" class="mini-icon-btn" data-edit-cat="${escapeHtml(cat.id)}" title="Edit kategori" aria-label="Edit kategori">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </button>
        </div>
        <div class="cat-amount ${cat.type === 'income' ? 'val-green' : 'val-coral'}">${formatRp(total)}</div>
        ${cat.type === 'expense' && budget > 0 ? `
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${escapeHtml(barColor)}"></div>
          </div>
          <div class="progress-meta">
            <span>Terpakai ${pct}%</span>
            <span>Batas ${formatRp(budget)}</span>
          </div>
        ` : `<div class="progress-meta"><span>${cat.type === 'expense' ? 'Tanpa batas anggaran' : 'Kategori pemasukan'}</span></div>`}
      </div>`;
    }

    document.getElementById('expenseCatGrid').innerHTML = state.categories
      .filter((c) => c.type === 'expense')
      .map(cardHtml)
      .join('');

    document.getElementById('incomeCatGrid').innerHTML = state.categories
      .filter((c) => c.type === 'income')
      .map(cardHtml)
      .join('');
  }

  // Render Pengaturan
  function renderPengaturan() {
    document.getElementById('setDisplayName').value = state.profile.name || '';
    document.getElementById('setSubtitle').value = state.profile.subtitle || '';
    document.getElementById('setMonthlyBudget').value = state.profile.monthlyBudget || '';
  }

  function renderAll() {
    renderNotifications();
    if (currentView === 'beranda') renderBeranda();
    else if (currentView === 'laporan') renderLaporan();
    else if (currentView === 'kategori') renderKategori();
    else if (currentView === 'pengaturan') renderPengaturan();
  }

  // Modal Helpers
  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  function openConfirm(title, message, onOk) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    confirmCallback = onOk;
    openModal('confirmModal');
  }

  function populateTxCategories(type, selectedId = null) {
    const sel = document.getElementById('txCategory');
    const cats = state.categories.filter((c) => c.type === type);
    sel.innerHTML = cats.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('');
    if (selectedId && cats.some((c) => c.id === selectedId)) sel.value = selectedId;
  }

  function setTxModalType(type) {
    modalTxType = type;
    document.querySelectorAll('[data-tx-type]').forEach((b) => {
      b.classList.toggle('active', b.dataset.txType === type);
    });
    populateTxCategories(type);
  }

  function openAddTxModal(type = 'expense') {
    document.getElementById('txModalTitle').textContent = type === 'income' ? 'Tambah Pemasukan' : 'Tambah Pengeluaran';
    document.getElementById('txId').value = '';
    document.getElementById('txTitle').value = '';
    document.getElementById('txAmount').value = '';
    document.getElementById('txNote').value = '';
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    document.getElementById('txDate').value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    document.getElementById('txTime').value = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    document.getElementById('txDeleteBtn').hidden = true;
    setTxModalType(type);
    openModal('txModal');
    setTimeout(() => document.getElementById('txTitle').focus(), 80);
  }

  function openEditTxModal(txId) {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx) return;
    document.getElementById('txModalTitle').textContent = 'Edit Transaksi';
    document.getElementById('txId').value = tx.id;
    document.getElementById('txTitle').value = tx.title;
    document.getElementById('txAmount').value = tx.amount;
    document.getElementById('txDate').value = tx.date;
    document.getElementById('txTime').value = tx.time || '12:00';
    document.getElementById('txNote').value = tx.note || '';
    document.getElementById('txDeleteBtn').hidden = false;
    setTxModalType(tx.type);
    populateTxCategories(tx.type, tx.categoryId);
    openModal('txModal');
  }

  function renderIconAndColorPickers() {
    document.getElementById('iconPicker').innerHTML = ICON_CHOICES.map((key) =>
      `<button type="button" class="icon-choice ${selectedCatIcon === key ? 'active' : ''}" data-pick-icon="${key}" aria-label="${key}">${renderIconContent(key)}</button>`
    ).join('');

    document.getElementById('colorPicker').innerHTML = COLOR_CHOICES.map((hex) =>
      `<button type="button" class="color-swatch ${selectedCatColor === hex ? 'active' : ''}" style="background:${hex}" data-pick-color="${hex}" aria-label="${hex}"></button>`
    ).join('');
  }

  function openCatModal(catId = null) {
    const existing = catId ? state.categories.find((c) => c.id === catId) : null;
    document.getElementById('catModalTitle').textContent = existing ? 'Edit Kategori' : 'Tambah Kategori';
    document.getElementById('catId').value = existing ? existing.id : '';
    document.getElementById('catName').value = existing ? existing.name : '';
    document.getElementById('catBudget').value = existing ? (existing.budget || '') : '';
    modalCatType = existing ? existing.type : 'expense';
    selectedCatIcon = existing ? existing.icon : 'sparkles';
    selectedCatColor = existing ? existing.color : COLOR_CHOICES[0];

    document.querySelectorAll('[data-cat-type]').forEach((b) => {
      b.classList.toggle('active', b.dataset.catType === modalCatType);
    });
    document.getElementById('catBudgetWrap').hidden = modalCatType !== 'expense';
    document.getElementById('catDeleteBtn').hidden = !existing || state.categories.filter((c) => c.type === existing.type).length <= 1;

    renderIconAndColorPickers();
    openModal('catModal');
  }

  // Export CSV / JSON
  function exportCsv() {
    const headers = ['Tanggal', 'Jam', 'Tipe', 'Judul', 'Kategori', 'Nominal', 'Catatan'];
    const rows = sortTransactionsDesc(state.transactions).map((tx) => {
      const cat = getCategory(tx.categoryId);
      return [
        tx.date,
        tx.time || '',
        tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
        tx.title,
        cat.name,
        tx.amount,
        tx.note || ''
      ].map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',');
    });
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    downloadBlob(csv, `axolotl-finance-${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8;');
    showToast('Laporan CSV berhasil diunduh!', 'success');
  }

  function exportJson() {
    const payload = JSON.stringify(state, null, 2);
    downloadBlob(payload, `axolotl-finance-backup-${new Date().toISOString().slice(0, 10)}.json`, 'application/json');
    showToast('Backup JSON berhasil diunduh!', 'success');
  }

  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // Event Bindings
  function bindEvents() {
    // Navigation buttons (sidebar, dock, brand, quick cards)
    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        switchView(navBtn.dataset.nav);
        return;
      }

      const closeBtn = e.target.closest('[data-close]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.close);
        return;
      }

      const delTxBtn = e.target.closest('[data-del-tx]');
      if (delTxBtn) {
        e.stopPropagation();
        const id = delTxBtn.dataset.delTx;
        openConfirm('Hapus Transaksi?', 'Transaksi ini akan dihapus permanen dari catatanmu.', () => {
          state.transactions = state.transactions.filter((t) => t.id !== id);
          saveState();
          renderAll();
          showToast('Transaksi dihapus', 'success');
        });
        return;
      }

      const editTxEl = e.target.closest('[data-edit-tx]');
      if (editTxEl) {
        openEditTxModal(editTxEl.dataset.editTx);
        return;
      }

      const editCatBtn = e.target.closest('[data-edit-cat]');
      if (editCatBtn) {
        openCatModal(editCatBtn.dataset.editCat);
        return;
      }

      const qa = e.target.closest('[data-qa]');
      if (qa) {
        const input = document.getElementById('txAmount');
        input.value = (Number(input.value) || 0) + Number(qa.dataset.qa);
        return;
      }

      const pickIcon = e.target.closest('[data-pick-icon]');
      if (pickIcon) {
        selectedCatIcon = pickIcon.dataset.pickIcon;
        renderIconAndColorPickers();
        return;
      }

      const pickColor = e.target.closest('[data-pick-color]');
      if (pickColor) {
        selectedCatColor = pickColor.dataset.pickColor;
        renderIconAndColorPickers();
        return;
      }

      // Close popover if clicking outside
      const pop = document.getElementById('notifPopover');
      if (!pop.hidden && !e.target.closest('.bell-container') && !e.target.closest('.mobile-bell-trigger')) {
        pop.hidden = true;
      }
    });

    // Saldo card click
    document.getElementById('saldoCard').addEventListener('click', () => switchView('laporan'));
    document.getElementById('saldoCard').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchView('laporan');
      }
    });

    // Quick buttons
    document.getElementById('btnQuickIncome').addEventListener('click', () => openAddTxModal('income'));
    document.getElementById('btnQuickExpense').addEventListener('click', () => openAddTxModal('expense'));
    document.getElementById('btnAddFromReport').addEventListener('click', () => openAddTxModal('expense'));
    document.getElementById('btnOpenAddCategory').addEventListener('click', () => openCatModal());

    // Bell triggers
    const toggleNotif = () => {
      const pop = document.getElementById('notifPopover');
      pop.hidden = !pop.hidden;
      document.getElementById('bellBtn').setAttribute('aria-expanded', String(!pop.hidden));
    };
    document.getElementById('bellBtn').addEventListener('click', toggleNotif);
    document.querySelector('.mobile-bell-trigger').addEventListener('click', toggleNotif);
    document.getElementById('markReadBtn').addEventListener('click', () => {
      state.notificationsRead = true;
      saveState();
      renderNotifications();
      showToast('Semua notifikasi ditandai dibaca');
    });

    // Transaction type toggles in modal
    document.querySelectorAll('[data-tx-type]').forEach((btn) => {
      btn.addEventListener('click', () => setTxModalType(btn.dataset.txType));
    });

    // Category type toggles in modal
    document.querySelectorAll('[data-cat-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalCatType = btn.dataset.catType;
        document.querySelectorAll('[data-cat-type]').forEach((b) => {
          b.classList.toggle('active', b.dataset.catType === modalCatType);
        });
        document.getElementById('catBudgetWrap').hidden = modalCatType !== 'expense';
      });
    });

    // Transaction form submit
    document.getElementById('txForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('txId').value;
      const title = document.getElementById('txTitle').value.trim();
      const amount = Number(document.getElementById('txAmount').value);
      const categoryId = document.getElementById('txCategory').value;
      const date = document.getElementById('txDate').value;
      const time = document.getElementById('txTime').value || '12:00';
      const note = document.getElementById('txNote').value.trim();

      if (!title || !(amount > 0) || !date) {
        showToast('Mohon lengkapi judul, nominal, dan tanggal', 'error');
        return;
      }

      if (id) {
        const idx = state.transactions.findIndex((t) => t.id === id);
        if (idx >= 0) {
          state.transactions[idx] = { id, type: modalTxType, title, amount, categoryId, date, time, note };
          showToast('Transaksi berhasil diperbarui!', 'success');
        }
      } else {
        state.transactions.push({
          id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          type: modalTxType,
          title,
          amount,
          categoryId,
          date,
          time,
          note
        });
        state.activeMonth = date.slice(0, 7);
        reportMonth = state.activeMonth;
        state.notificationsRead = false;
        showToast(modalTxType === 'income' ? 'Pemasukan tercatat! ✨' : 'Pengeluaran tercatat!', 'success');
      }

      saveState();
      closeModal('txModal');
      renderAll();
    });

    document.getElementById('txDeleteBtn').addEventListener('click', () => {
      const id = document.getElementById('txId').value;
      if (!id) return;
      closeModal('txModal');
      openConfirm('Hapus Transaksi?', 'Transaksi ini akan dihapus permanen.', () => {
        state.transactions = state.transactions.filter((t) => t.id !== id);
        saveState();
        renderAll();
        showToast('Transaksi dihapus', 'success');
      });
    });

    // Category form submit
    document.getElementById('catForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('catId').value;
      const name = document.getElementById('catName').value.trim();
      const budget = modalCatType === 'expense' ? Math.max(0, Number(document.getElementById('catBudget').value) || 0) : 0;
      if (!name) return;

      if (id) {
        const idx = state.categories.findIndex((c) => c.id === id);
        if (idx >= 0) {
          state.categories[idx] = {
            ...state.categories[idx],
            name,
            type: modalCatType,
            icon: selectedCatIcon,
            color: selectedCatColor,
            rowColor: selectedCatColor,
            budget
          };
          showToast('Kategori diperbarui!', 'success');
        }
      } else {
        state.categories.push({
          id: `cat-${Date.now()}`,
          name,
          type: modalCatType,
          icon: selectedCatIcon,
          color: selectedCatColor,
          rowColor: selectedCatColor,
          budget
        });
        showToast('Kategori baru ditambahkan!', 'success');
      }

      saveState();
      closeModal('catModal');
      renderAll();
    });

    document.getElementById('catDeleteBtn').addEventListener('click', () => {
      const id = document.getElementById('catId').value;
      const target = state.categories.find((c) => c.id === id);
      if (!target) return;
      closeModal('catModal');
      openConfirm('Hapus Kategori?', `Kategori "${target.name}" akan dihapus. Transaksi lama akan dialihkan ke kategori lain bertipe sama.`, () => {
        const fallback = state.categories.find((c) => c.id !== id && c.type === target.type);
        if (!fallback) return;
        state.transactions.forEach((tx) => {
          if (tx.categoryId === id) tx.categoryId = fallback.id;
        });
        state.categories = state.categories.filter((c) => c.id !== id);
        saveState();
        renderAll();
        showToast('Kategori dihapus', 'success');
      });
    });

    // Confirm OK
    document.getElementById('confirmOkBtn').addEventListener('click', () => {
      closeModal('confirmModal');
      if (typeof confirmCallback === 'function') {
        confirmCallback();
        confirmCallback = null;
      }
    });

    // Laporan filters
    document.getElementById('reportMonthFilter').addEventListener('change', (e) => {
      reportMonth = e.target.value;
      renderLaporan();
    });
    document.getElementById('categoryFilter').addEventListener('change', () => renderLaporan());
    document.getElementById('txSearch').addEventListener('input', () => renderLaporan());
    document.querySelectorAll('#typeFilterChips .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        reportFilterType = chip.dataset.type;
        document.querySelectorAll('#typeFilterChips .chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderLaporan();
      });
    });

    // Exports & Settings
    document.getElementById('exportCsvBtn').addEventListener('click', exportCsv);
    document.getElementById('btnExportCsvSettings').addEventListener('click', exportCsv);
    document.getElementById('btnExportJson').addEventListener('click', exportJson);

    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.categories)) {
            throw new Error('Format tidak valid');
          }
          state = parsed;
          saveState();
          reportMonth = state.activeMonth || '2026-12';
          renderAll();
          showToast('Data backup berhasil dipulihkan!', 'success');
        } catch {
          showToast('File JSON tidak valid!', 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('profileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile.name = document.getElementById('setDisplayName').value.trim();
      state.profile.subtitle = document.getElementById('setSubtitle').value.trim() || 'Ayo catat pengeluaran hari ini ✨';
      state.profile.monthlyBudget = Math.max(0, Number(document.getElementById('setMonthlyBudget').value) || 0);
      state.notificationsRead = false;
      saveState();
      renderAll();
      showToast('Pengaturan disimpan!', 'success');
    });

    document.getElementById('btnResetDemo').addEventListener('click', () => {
      openConfirm('Reset ke Data Contoh?', 'Semua perubahan akan diganti dengan data contoh awal (Saldo Rp 250.000).', () => {
        state = createDefaultState();
        reportMonth = state.activeMonth;
        saveState();
        renderAll();
        showToast('Data contoh dipulihkan!', 'success');
      });
    });

    document.getElementById('btnClearAll').addEventListener('click', () => {
      openConfirm('Hapus Semua Transaksi?', 'Semua riwayat transaksi akan dikosongkan. Pastikan kamu sudah export backup jika diperlukan.', () => {
        state.transactions = [];
        saveState();
        renderAll();
        showToast('Semua transaksi dikosongkan', 'success');
      });
    });

    // Modal backdrop & Escape key close
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((bd) => (bd.hidden = true));
        document.getElementById('notifPopover').hidden = true;
      }
    });

    // PWA Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.getElementById('btnInstallPwa');
      btn.hidden = false;
      btn.onclick = async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        btn.hidden = true;
      };
    });
  }

  // Register Service Worker on http/https only
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  bindEvents();
  renderAll();
})();
