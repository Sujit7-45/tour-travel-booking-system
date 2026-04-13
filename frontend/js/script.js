// Veena World - India Tours - Simple interactions
document.addEventListener('DOMContentLoaded', function () {
  // User authentication state
  function isLoggedIn() {
    return localStorage.getItem('user') !== null;
  }

  function getUser() {
    var user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  function setUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  function logout() {
    localStorage.removeItem('user');
    updateAuthUI();
  }

  function updateAuthUI() {
    var loginBtn = document.querySelector('.btn-login');
    if (!loginBtn) return;

    if (isLoggedIn()) {
      var user = getUser();
      loginBtn.textContent = '👤 ' + user.name;
      loginBtn.classList.add('logged-in');
    } else {
      loginBtn.textContent = 'Login';
      loginBtn.classList.remove('logged-in');
    }
  }

  // Initialize auth UI
  updateAuthUI();

  var searchInput = document.querySelector('.hero-search input');
  var searchBtn = document.querySelector('.hero-search .btn-primary');
  if (searchBtn && searchInput) {
    function getDestinationSlugFromQuery(query) {
      // Map common search terms to destination slugs used in packages.html?destination=<slug>
      var map = {
        'rajasthan': 'rajasthan',
        'jaipur': 'rajasthan',
        'udaipur': 'rajasthan',
        'pink city': 'rajasthan',
        'kerala': 'kerala',
        'munnar': 'kerala',
        'cochin': 'kerala',
        'sikkim': 'sikkim-darjeeling',
        'darjeeling': 'sikkim-darjeeling',
        'gangtok': 'sikkim-darjeeling',
        'andaman': 'andaman-nicobar',
        'nicobar': 'andaman-nicobar',
        'north east': 'north-east',
        'north-east': 'north-east',
        'goa': 'goa',
        'himachal': 'himachal-pradesh',
        'himachal pradesh': 'himachal-pradesh',
        'leh': 'leh-ladakh',
        'ladakh': 'leh-ladakh',
        'jammu': 'jammu-kashmir',
        'kashmir': 'jammu-kashmir',
        'gujarat': 'gujarat',
        'uttar pradesh': 'uttar-pradesh',
        'uttar-pradesh': 'uttar-pradesh',
        'nainital': 'nainital-mussoorie-corbett',
        'mussoorie': 'nainital-mussoorie-corbett',
        'corbett': 'nainital-mussoorie-corbett',
        'tamil nadu': 'tamil-nadu',
        'tamil-nadu': 'tamil-nadu',
        'maharashtra': 'maharashtra'
      };
      // First try exact match, then try to find substrings
      if (map[query]) return map[query];
      for (var key in map) {
        if (query.indexOf(key) > -1) return map[key];
      }
      return '';
    }

    searchBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var q = searchInput.value.trim().toLowerCase();
      document.getElementById('packages') && document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
      if (!q) {
        window.location.href = 'packages.html';
        return;
      }

      // If we're on the index page (or any page without tour cards), redirect to the best matching destination
      var hasTourCards = document.querySelectorAll('.tour-card').length > 0;
      if (!hasTourCards) {
        var slug = getDestinationSlugFromQuery(q);
        if (slug) {
          window.location.href = 'packages.html?destination=' + encodeURIComponent(slug);
          return;
        }
        // Fallback: search all packages by sending query param (handled by packages.js if implemented)
        window.location.href = 'packages.html?search=' + encodeURIComponent(q);
        return;
      }

      document.querySelectorAll('.tour-card').forEach(function (card) {
        var title = (card.querySelector('h3') && card.querySelector('h3').textContent) || '';
        card.style.display = title.toLowerCase().indexOf(q) > -1 ? '' : 'none';
      });
    });
    searchInput.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') searchBtn.click();
    });
  }

  // Modal handling
  var modal = document.getElementById('auth-modal');
  var profileModal = document.getElementById('profile-modal');
  var loginBtn = document.querySelector('.btn-login');
  var closeBtns = document.querySelectorAll('.close-modal');
  var switchToRegister = document.getElementById('switch-to-register');
  var switchToLogin = document.getElementById('switch-to-login');
  var loginContainer = document.getElementById('login-container');
  var registerContainer = document.getElementById('register-container');
  var loginForm = document.getElementById('login-form');
  var registerForm = document.getElementById('register-form');
  var logoutBtn = document.getElementById('logout-btn');
  var profileName = document.getElementById('profile-name');
  var profileEmail = document.getElementById('profile-email');

  if (loginBtn) {
    loginBtn.addEventListener('click', function(e) {
      e.preventDefault();
      if (isLoggedIn()) {
        // Open profile modal
        var user = getUser();
        if (profileName) profileName.textContent = user.name;
        if (profileEmail) profileEmail.textContent = user.email;
        profileModal.style.display = 'block';
      } else {
        // Open login modal
        modal.style.display = 'block';
        loginContainer.style.display = 'block';
        registerContainer.style.display = 'none';
      }
    });
  }

  closeBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      modal.style.display = 'none';
      profileModal.style.display = 'none';
    });
  });

  window.addEventListener('click', function(e) {
    if (e.target === modal || e.target === profileModal) {
      modal.style.display = 'none';
      profileModal.style.display = 'none';
    }
  });

  if (switchToRegister) {
    switchToRegister.addEventListener('click', function(e) {
      e.preventDefault();
      loginContainer.style.display = 'none';
      registerContainer.style.display = 'block';
    });
  }

  if (switchToLogin) {
    switchToLogin.addEventListener('click', function(e) {
      e.preventDefault();
      registerContainer.style.display = 'none';
      loginContainer.style.display = 'block';
    });
  }

  // Skip simulated auth when pages use id-based fields + backend (inline fetch handlers).
  if (loginForm && !document.getElementById('login-email')) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = loginForm.email.value;
      var password = loginForm.password.value;
      var user = { name: email.split('@')[0], email: email };
      setUser(user);
      modal.style.display = 'none';
      updateAuthUI();
      alert('Logged in successfully!');
    });
  }

  if (registerForm && !document.getElementById('username')) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var name = registerForm.name.value;
      var email = registerForm.email.value;
      var password = registerForm.password.value;
      var confirmPassword = registerForm['confirm-password'].value;
      if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      var user = { name: name, email: email };
      setUser(user);
      modal.style.display = 'none';
      updateAuthUI();
      alert('Registered and logged in successfully!');
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      logout();
      profileModal.style.display = 'none';
      alert('Logged out successfully!');
    });
  }

});
