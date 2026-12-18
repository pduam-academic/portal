/**
 * PDUAM Academic Portal & Office Suite — Shared App Helper
 * Works from root pages (root='') and sub-pages inside tools/ or public/ (root='../').
 */
window.OfficeSuite = (function () {
  const SESSION_KEY = 'pduam_office_session_v1';

  const ICONS = {
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22 6 12 13 2 6"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || ICONS.file;
  }

  function escapeHtml(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(sessionObj) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function requireAuth(loginPath, opts) {
    const session = getSession();
    if (!session || !session.auth || !session.user) {
      window.location.replace(loginPath || 'portal.html');
      return null;
    }
    if (opts && opts.adminOnly && session.user.accountType !== 'ADMIN') {
      alert('Administrator access required.');
      window.location.replace(loginPath || 'portal.html');
      return null;
    }
    if (opts && opts.permission && !hasPermission(session.user, opts.permission)) {
      alert('You do not have permission to open this module.');
      window.location.replace(loginPath || 'portal.html');
      return null;
    }
    return session;
  }

  function hasPermission(user, perm) {
    if (!user) return false;
    if (user.accountType === 'ADMIN') return true;
    const list = Array.isArray(user.permissions)
      ? user.permissions.map(p => String(p).trim().toUpperCase())
      : [];
    if (list.includes('ALL')) return true;
    if (Array.isArray(perm)) {
      return perm.some(tag => list.includes(String(tag).trim().toUpperCase()));
    }
    return list.includes(String(perm || '').trim().toUpperCase());
  }

  async function apiCall(action, payload, customAuth) {
    const cfg = window.APP_CONFIG || {};
    const apiUrl = String(cfg.API_URL || '').trim();
    if (!apiUrl || apiUrl.includes('PASTE_YOUR_')) {
      throw new Error('Web App URL is not configured yet in config.js.');
    }

    const session = getSession();
    const auth = customAuth || (session ? session.auth : null);
    if (!auth) {
      throw new Error('Not signed in. Please log in again.');
    }

    const body = Object.assign({ action, auth }, payload || {});
    const res = await fetch(apiUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      throw new Error('Server returned an unexpected response. Verify the Apps Script /exec deployment URL and access setting.');
    }
    if (!data.ok) {
      throw new Error(data.error || 'Request failed.');
    }
    return data;
  }

  async function login(username, password, accountType) {
    const auth = {
      username: String(username || '').trim(),
      password: String(password || ''),
      accountType: String(accountType || 'USER').trim().toUpperCase()
    };
    const data = await apiCall('login', {}, auth);
    const sessionObj = {
      auth,
      user: data.user,
      config: data.config || {}
    };
    saveSession(sessionObj);
    return sessionObj;
  }

  function logout(redirectUrl) {
    clearSession();
    window.location.href = redirectUrl || 'portal.html';
  }

  function renderLogoHtml(rootPrefix) {
    const cfg = window.APP_CONFIG || {};
    const src = (rootPrefix || '') + (cfg.COLLEGE_LOGO || 'assets/college_logo.png');
    return (
      '<div class="college-logo-wrap">' +
        '<img src="' + escapeHtml(src) + '" alt="College Emblem" ' +
        'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
        '<div class="logo-fallback" style="display:none;">PDUAM</div>' +
      '</div>'
    );
  }

  function renderHeader(targetId, opts) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const cfg = window.APP_CONFIG || {};
    const o = opts || {};
    const root = o.root || '';
    const session = getSession();
    const serverCfg = (session && session.config) ? session.config : {};

    const title = o.title || serverCfg.COLLEGE_NAME || cfg.COLLEGE_NAME;
    const subLine = o.subLine || serverCfg.COLLEGE_SUBTITLE || cfg.COLLEGE_SUBTITLE;
    const portalLine = o.portalLine || cfg.PUBLIC_SITE_TITLE;

    let actionHtml = '';
    if (o.actionHref && o.actionLabel) {
      actionHtml =
        '<a class="header-action" href="' + escapeHtml(o.actionHref) + '">' +
          (o.actionIcon ? '<span style="width:16px;height:16px;display:inline-flex;">' + icon(o.actionIcon) + '</span>' : '') +
          '<span>' + escapeHtml(o.actionLabel) + '</span>' +
        '</a>';
    }

    el.innerHTML =
      '<div class="header-inner">' +
        '<div class="header-brand">' +
          renderLogoHtml(root) +
          '<div class="header-text">' +
            '<h1>' + escapeHtml(title) + '</h1>' +
            '<p class="sub-line">' + escapeHtml(subLine) + '</p>' +
            '<p class="portal-line">' + escapeHtml(portalLine) + '</p>' +
          '</div>' +
        '</div>' +
        actionHtml +
      '</div>';
  }

  function openChangePasswordModal() {
    let modal = document.getElementById('pw-change-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pw-change-modal';
      modal.className = 'modal-backdrop';
      modal.innerHTML =
        '<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="pw-modal-title">' +
          '<h3 id="pw-modal-title">Change Password</h3>' +
          '<div id="pw-modal-alert" class="alert"></div>' +
          '<form id="pw-change-form">' +
            '<div class="form-group">' +
              '<label for="pw-new">New Password (min 6 characters)</label>' +
              '<input id="pw-new" type="password" class="form-control" minlength="6" required autocomplete="new-password">' +
            '</div>' +
            '<div class="form-group">' +
              '<label for="pw-confirm">Confirm New Password</label>' +
              '<input id="pw-confirm" type="password" class="form-control" minlength="6" required autocomplete="new-password">' +
            '</div>' +
            '<div class="modal-actions">' +
              '<button type="button" class="btn" id="pw-cancel-btn">Cancel</button>' +
              '<button type="submit" class="btn btn-primary" id="pw-save-btn">Update Password</button>' +
            '</div>' +
          '</form>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.classList.remove('open');
      });
      document.getElementById('pw-cancel-btn').addEventListener('click', function () {
        modal.classList.remove('open');
      });
      document.getElementById('pw-change-form').addEventListener('submit', async function (e) {
        e.preventDefault();
        const alertEl = document.getElementById('pw-modal-alert');
        const saveBtn = document.getElementById('pw-save-btn');
        const np = document.getElementById('pw-new').value;
        const cp = document.getElementById('pw-confirm').value;

        alertEl.className = 'alert';
        alertEl.textContent = '';

        if (np !== cp) {
          alertEl.className = 'alert alert-error show';
          alertEl.textContent = 'Passwords do not match.';
          return;
        }
        saveBtn.disabled = true;
        saveBtn.textContent = 'Updating...';
        try {
          await apiCall('changepassword', { newPassword: np });
          const session = getSession();
          if (session && session.auth) {
            session.auth.password = np;
            saveSession(session);
          }
          alertEl.className = 'alert alert-success show';
          alertEl.textContent = 'Password updated successfully.';
          document.getElementById('pw-change-form').reset();
          setTimeout(function () { modal.classList.remove('open'); }, 900);
        } catch (err) {
          alertEl.className = 'alert alert-error show';
          alertEl.textContent = err.message || 'Could not update password.';
        } finally {
          saveBtn.disabled = false;
          saveBtn.textContent = 'Update Password';
        }
      });
    }

    const alertEl = document.getElementById('pw-modal-alert');
    alertEl.className = 'alert';
    alertEl.textContent = '';
    document.getElementById('pw-change-form').reset();
    modal.classList.add('open');
  }

  return {
    icon,
    escapeHtml,
    getSession,
    clearSession,
    requireAuth,
    hasPermission,
    apiCall,
    login,
    logout,
    renderHeader,
    openChangePasswordModal
  };
})();