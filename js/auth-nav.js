document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);

  document.querySelectorAll('a[href="login.html"], a[href^="login.html?"]').forEach((link) => {
    const target = new URL(link.href, window.location.href);
    if (target.origin !== window.location.origin) return;
    target.searchParams.set('return', `${window.location.pathname}${window.location.search}${window.location.hash}`);
    link.href = `${target.pathname.split('/').pop()}${target.search}${target.hash}`;
  });

  const authError = params.get('error');
  if (authError) {
    const details = params.get('desc');
    alert(`Sign-in failed.\n\nError: ${authError}${details ? `\nDetails: ${details}` : ''}`);
    window.history.replaceState({}, document.title, window.location.pathname);
    return;
  }

  const oauthUser = params.get('user');
  if (oauthUser && oauthUser !== 'undefined') {
    const user = {
      username: oauthUser,
      email: params.get('email') && params.get('email') !== 'undefined' ? params.get('email') : ''
    };
    localStorage.setItem('user', JSON.stringify(user));

    const loginReturn = sessionStorage.getItem('loginReturn');
    if (loginReturn) {
      try {
        const target = new URL(loginReturn, window.location.origin);
        if (target.origin === window.location.origin && target.pathname !== '/login.html') {
          sessionStorage.removeItem('loginReturn');
          window.location.replace(`${target.pathname}${target.search}${target.hash}`);
          return;
        }
      } catch (_) {
        sessionStorage.removeItem('loginReturn');
      }
    }
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  const loginButton = document.querySelector('.login-btn');
  if (!loginButton) return;

  const userData = localStorage.getItem('user');
  if (!userData) return;

  try {
    const user = JSON.parse(userData);
    const profile = document.createElement('div');
    profile.className = 'user-profile-dropdown';

    const toggle = document.createElement('button');
    toggle.className = 'user-profile-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Open account menu');
    toggle.setAttribute('aria-expanded', 'false');
    const avatar = document.createElement('img');
    avatar.src = 'https://www.gravatar.com/avatar/default?d=identicon&s=100';
    avatar.className = 'nav-user-img';
    avatar.alt = '';
    toggle.append(avatar);

    const menu = document.createElement('div');
    menu.className = 'profile-dropdown-menu';
    const info = document.createElement('div');
    info.className = 'user-info-header';
    const name = document.createElement('p');
    name.className = 'user-info-name';
    name.textContent = user.username || 'Student';
    const email = document.createElement('p');
    email.className = 'user-info-email';
    email.textContent = user.email || '';
    info.append(name, email);

    const dashboard = document.createElement('a');
    dashboard.href = 'dashboard.html';
    dashboard.className = 'dropdown-item';
    dashboard.textContent = 'Dashboard';
    const logout = document.createElement('button');
    logout.type = 'button';
    logout.className = 'dropdown-item logout-btn';
    logout.textContent = 'Log out';
    menu.append(info, dashboard, logout);
    profile.append(toggle, menu);
    loginButton.replaceWith(profile);

    const style = document.createElement('style');
    style.textContent = `
      .user-profile-dropdown { position: relative; display: inline-block; margin-left: 10px; vertical-align: middle; }
      .user-profile-toggle { display: block; padding: 0; border: 0; border-radius: 50%; background: transparent; cursor: pointer; }
      .user-profile-toggle:focus-visible { outline: 3px solid var(--primary-blue); outline-offset: 3px; }
      .nav-user-img { display: block; width: 38px; height: 38px; border: 2px solid var(--primary-blue); border-radius: 50%; object-fit: cover; background: #222; }
      .profile-dropdown-menu { display: none; position: absolute; top: 125%; right: 0; z-index: 9999; min-width: 240px; padding: 10px 0; border: 1px solid var(--border-color); border-radius: 8px; background: var(--nav-bg); box-shadow: 0 8px 24px rgba(0,0,0,.2); font-family: 'Montserrat', sans-serif; }
      .profile-dropdown-menu.show { display: block; }
      .user-info-header { margin-bottom: 5px; padding: 12px 15px; border-bottom: 1px solid var(--border-color); text-align: left; }
      .user-info-name { margin: 0 0 4px; color: var(--text-color); font-size: .95rem; font-weight: 600; }
      .user-info-email { margin: 0; color: var(--text-color); opacity: .7; font-size: .8rem; overflow-wrap: anywhere; }
      .dropdown-item { display: block; width: 100%; padding: 10px 15px; border: 0; background: transparent; color: var(--text-color); font: inherit; font-size: .9rem; text-align: left; text-decoration: none; cursor: pointer; }
      .dropdown-item:hover, .dropdown-item:focus-visible { background: var(--card-bg); color: var(--primary-blue); }
      .logout-btn { margin-top: 5px; border-top: 1px solid var(--border-color); color: #d33; }
    `;
    document.head.append(style);

    function closeMenu() {
      menu.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = menu.classList.toggle('show');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    document.addEventListener('click', closeMenu);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('show')) {
        closeMenu();
        toggle.focus();
      }
    });
    logout.addEventListener('click', () => {
      localStorage.removeItem('user');
      window.location.href = 'index.html';
    });
  } catch (error) {
    console.error('Unable to load the saved account.');
    localStorage.removeItem('user');
  }
});
