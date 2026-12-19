/**
 * PDUAM Academic Portal — Shared Public Documents Renderer
 * Reads strictly published rows from Code.gs (?action=publicdocs&section=...)
 */
window.PublicDocsPortal = (function () {
  let stylesInjected = false;

  function injectStyles() {
    if (stylesInjected) return;
    stylesInjected = true;
    const style = document.createElement('style');
    style.textContent =
      '.pub-hero { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:16px; }' +
      '.pub-hero h2 { margin:0; font-size:1.28rem; color:var(--text); }' +
      '.pub-hero p { margin:3px 0 0; font-size:0.88rem; color:var(--muted); }' +
      '.pub-filters { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px; }' +
      '.pub-filters .form-control { flex:1 1 165px; padding:9px 12px; font-size:0.88rem; }' +
      '.pub-filters .pub-search { flex:2 1 240px; }' +
      '.doc-list { display:flex; flex-direction:column; gap:12px; }' +
      '.doc-item { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:16px 18px; box-shadow:var(--shadow); display:flex; align-items:center; justify-content:space-between; gap:16px; transition:border-color 0.15s ease, box-shadow 0.15s ease; }' +
      '.doc-item:hover { border-color:#bfd1e8; box-shadow:var(--shadow-hover); }' +
      '.doc-item-main { min-width:0; flex:1 1 auto; }' +
      '.doc-meta-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:6px; }' +
      '.doc-chip { display:inline-block; background:#eef3fa; color:#29456b; border-radius:6px; padding:2px 8px; font-size:0.72rem; font-weight:600; }' +
      '.doc-title { margin:0; font-size:1rem; font-weight:700; color:var(--text); line-height:1.35; }' +
      '.doc-desc { margin:4px 0 0; font-size:0.86rem; color:var(--muted); }' +
      '.doc-date { margin:6px 0 0; font-size:0.76rem; color:#748399; }' +
      '.doc-actions { display:flex; align-items:center; gap:8px; flex-shrink:0; }' +
      '.pub-state { text-align:center; padding:34px 18px; background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); color:var(--muted); font-size:0.92rem; }' +
      '@media (max-width:680px) { .doc-item { flex-direction:column; align-items:flex-start; } .doc-actions { width:100%; } .doc-actions .btn { flex:1; } }';
    document.head.appendChild(style);
  }

  function isSafeUrl(url) {
    return /^https?:\/\/.+/i.test(String(url || '').trim());
  }

  function formatDateLabel(dateStr) {
    const s = String(dateStr || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const parts = s.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const mIdx = parseInt(parts[1], 10) - 1;
    return parts[2] + ' ' + (months[mIdx] || parts[1]) + ' ' + parts[0];
  }

  function populateSelect(el, label, values) {
    if (!el) return;
    const unique = Array.from(new Set(values.filter(Boolean))).sort();
    el.innerHTML = '<option value="">' + OfficeSuite.escapeHtml(label) + '</option>' +
      unique.map(function (v) {
        return '<option value="' + OfficeSuite.escapeHtml(v) + '">' + OfficeSuite.escapeHtml(v) + '</option>';
      }).join('');
    el.style.display = unique.length > 0 ? '' : 'none';
  }

  function init(opts) {
    injectStyles();
    const cfg = window.APP_CONFIG || {};
    const esc = OfficeSuite.escapeHtml;
    const section = opts.section;

    document.title = opts.pageTitle + ' — ' + (cfg.PUBLIC_SITE_TITLE || 'PDUAM Academic Portal');
    OfficeSuite.renderHeader('site-header', {
      root: '../',
      portalLine: (cfg.PUBLIC_SITE_TITLE || 'PDUAM Academic Portal') + ' · ' + opts.pageTitle,
      actionHref: '../portal.html',
      actionLabel: 'Office Suite Login',
      actionIcon: 'lock'
    });

    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
      footerEl.textContent = (cfg.COLLEGE_NAME || 'PDUAM') + ', Amjonga · ' + (cfg.PUBLIC_SITE_TITLE || 'PDUAM Academic Portal');
    }

    const mount = document.getElementById('public-app');
    let extraBarHtml = '';
    if (opts.externalHighlight && isSafeUrl(opts.externalHighlight.href)) {
      extraBarHtml =
        '<a class="strip-bar" href="' + esc(opts.externalHighlight.href) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="strip-left">' +
            '<span class="strip-icon">' + OfficeSuite.icon(opts.externalHighlight.icon || 'megaphone') + '</span>' +
            '<span>' + esc(opts.externalHighlight.label) + '</span>' +
          '</span>' +
          '<span class="strip-right">' + esc(opts.externalHighlight.hint || 'Open Website ↗') + '</span>' +
        '</a>';
    }

    mount.innerHTML =
      '<div class="breadcrumb">' +
        '<a href="../index.html">&larr; Back to Academic Portal</a>' +
        '<span id="pub-count-label"></span>' +
      '</div>' +
      '<div class="pub-hero">' +
        '<div>' +
          '<h2>' + esc(opts.pageTitle) + '</h2>' +
          '<p>' + esc(opts.pageSubtitle || '') + '</p>' +
        '</div>' +
      '</div>' +
      extraBarHtml +
      '<div class="pub-filters">' +
        '<input id="pub-search" type="search" class="form-control pub-search" placeholder="' + esc(opts.searchPlaceholder || 'Search documents...') + '">' +
        '<select id="pub-cat" class="form-control" style="display:none;"></select>' +
        (opts.showDepartmentFilter ? '<select id="pub-dept" class="form-control" style="display:none;"></select>' : '') +
        (opts.showSemesterFilter ? '<select id="pub-sem" class="form-control" style="display:none;"></select>' : '') +
      '</div>' +
      '<div id="pub-list" class="doc-list">' +
        '<div class="pub-state">Loading ' + esc(opts.pageTitle.toLowerCase()) + '...</div>' +
      '</div>';

    let allItems = [];

    function renderList() {
      const q = String(document.getElementById('pub-search').value || '').trim().toLowerCase();
      const cat = document.getElementById('pub-cat') ? document.getElementById('pub-cat').value : '';
      const dept = document.getElementById('pub-dept') ? document.getElementById('pub-dept').value : '';
      const sem = document.getElementById('pub-sem') ? document.getElementById('pub-sem').value : '';

      const filtered = allItems.filter(function (it) {
        if (cat && it.category !== cat) return false;
        if (dept && it.department !== dept) return false;
        if (sem && it.semester !== sem) return false;
        if (q) {
          const hay = [it.title, it.description, it.category, it.department, it.semester, it.session]
            .join(' ').toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      const countEl = document.getElementById('pub-count-label');
      countEl.textContent = filtered.length + (filtered.length === 1 ? ' document' : ' documents');

      const listEl = document.getElementById('pub-list');
      if (allItems.length === 0) {
        listEl.innerHTML = '<div class="pub-state">' + esc(opts.emptyMessage || 'No documents have been published in this section yet.') + '</div>';
        return;
      }
      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="pub-state">No documents match your current search or filter.</div>';
        return;
      }

      listEl.innerHTML = filtered.map(function (it) {
        const viewHref = isSafeUrl(it.viewUrl) ? it.viewUrl : '';
        const dlHref = isSafeUrl(it.downloadUrl) ? it.downloadUrl : '';
        const isDrive = Boolean(it.fileId);

        const tags = [];
        if (it.pinned) tags.push('<span class="badge badge-amber">Pinned</span>');
        if (it.category) tags.push('<span class="badge badge-blue">' + esc(it.category) + '</span>');
        if (it.department && it.department.toUpperCase() !== 'ALL') tags.push('<span class="doc-chip">' + esc(it.department) + '</span>');
        if (it.semester) tags.push('<span class="doc-chip">' + esc(it.semester) + '</span>');
        if (it.session) tags.push('<span class="doc-chip">' + esc(it.session) + '</span>');

        let actionsHtml = '';
        if (isDrive) {
          if (viewHref) {
            actionsHtml += '<a class="btn" href="' + esc(viewHref) + '" target="_blank" rel="noopener noreferrer">View</a>';
          }
          if (dlHref) {
            actionsHtml += '<a class="btn btn-primary" href="' + esc(dlHref) + '" target="_blank" rel="noopener noreferrer">Download</a>';
          }
        } else if (viewHref) {
          actionsHtml += '<a class="btn btn-primary" href="' + esc(viewHref) + '" target="_blank" rel="noopener noreferrer">Open Link &nearr;</a>';
        }

        return (
          '<article class="doc-item">' +
            '<div class="doc-item-main">' +
              (tags.length ? '<div class="doc-meta-row">' + tags.join('') + '</div>' : '') +
              '<h3 class="doc-title">' + esc(it.title) + '</h3>' +
              (it.description ? '<p class="doc-desc">' + esc(it.description) + '</p>' : '') +
              (it.datePublished ? '<p class="doc-date">Published: ' + esc(formatDateLabel(it.datePublished)) + '</p>' : '') +
            '</div>' +
            '<div class="doc-actions">' + actionsHtml + '</div>' +
          '</article>'
        );
      }).join('');
    }

    async function fetchDocs() {
      const apiUrl = String(cfg.API_URL || '').trim();
      const listEl = document.getElementById('pub-list');
      if (!apiUrl || apiUrl.includes('PASTE_YOUR_')) {
        listEl.innerHTML = '<div class="pub-state">Portal API URL is not configured yet in config.js.</div>';
        return;
      }

      try {
        const sep = apiUrl.indexOf('?') === -1 ? '?' : '&';
        const url = apiUrl + sep + 'action=publicdocs&section=' + encodeURIComponent(section);
        const res = await fetch(url, { method: 'GET', redirect: 'follow' });
        const data = await res.json();
        if (!data || !data.ok) {
          throw new Error((data && data.error) || 'Could not load documents.');
        }

        allItems = Array.isArray(data.items) ? data.items : [];
        populateSelect(document.getElementById('pub-cat'), 'All Categories', allItems.map(function (i) { return i.category; }));
        if (opts.showDepartmentFilter) {
          populateSelect(
            document.getElementById('pub-dept'),
            'All Departments',
            allItems.map(function (i) { return (i.department && i.department.toUpperCase() !== 'ALL') ? i.department : ''; })
          );
        }
        if (opts.showSemesterFilter) {
          populateSelect(document.getElementById('pub-sem'), 'All Semesters', allItems.map(function (i) { return i.semester; }));
        }
        renderList();
      } catch (err) {
        listEl.innerHTML =
          '<div class="pub-state">' +
            '<p style="margin:0 0 10px;">Unable to load documents right now.</p>' +
            '<button type="button" class="btn btn-primary btn-sm" id="pub-retry-btn">Try Again</button>' +
          '</div>';
        const retryBtn = document.getElementById('pub-retry-btn');
        if (retryBtn) retryBtn.addEventListener('click', fetchDocs);
      }
    }

    document.getElementById('pub-search').addEventListener('input', renderList);
    document.getElementById('pub-cat').addEventListener('change', renderList);
    if (document.getElementById('pub-dept')) document.getElementById('pub-dept').addEventListener('change', renderList);
    if (document.getElementById('pub-sem')) document.getElementById('pub-sem').addEventListener('change', renderList);

    fetchDocs();
  }

  return { init: init };
})();
