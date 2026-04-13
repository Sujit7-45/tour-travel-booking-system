(function () {
  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name) || '';
  }

  function formatPrice(n) {
    if (n >= 1000) {
      var thousands = Math.floor(n / 1000);
      var rest = n % 1000;
      return thousands + ',' + (rest === 0 ? '000' : String(rest).padStart(3, '0'));
    }
    return String(n);
  }

  function renderDetail(tour) {
    var destName = (typeof DESTINATION_NAMES !== 'undefined' && DESTINATION_NAMES[tour.destination]) ? DESTINATION_NAMES[tour.destination] : tour.destination;
    var html = '';
    html += '<section class="tour-detail-hero" style="background-image: url(\'' + tour.image + '\')">';
    html += '<div class="tour-detail-hero-overlay"></div>';
    html += '<div class="container tour-detail-hero-inner">';
    html += '<p class="tour-detail-region">' + destName + '</p>';
    html += '<h1 class="tour-detail-title">' + tour.name + '</h1>';
    html += '<p class="tour-detail-meta">' + tour.days + ' Days · All-inclusive</p>';
    html += '<p class="tour-detail-price">Starts from <strong>₹' + formatPrice(tour.price) + '</strong> per person</p>';
    html += '</div></section>';

    html += '<section class="page-content tour-detail-body">';
    html += '<div class="container">';
    html += '<div class="tour-detail-description">';
    html += '<h2>About this tour</h2>';
    html += '<p>' + (tour.description || '') + '</p>';
    html += '</div>';

    html += '<div class="tour-detail-itinerary">';
    html += '<h2>Day-by-day itinerary</h2>';
    if (tour.itinerary && tour.itinerary.length) {
      html += '<ol class="itinerary-list">';
      tour.itinerary.forEach(function (item) {
        html += '<li class="itinerary-item">';
        html += '<span class="itinerary-day">Day ' + item.day + '</span>';
        html += '<div class="itinerary-content">';
        html += '<h3>' + item.title + '</h3>';
        html += '<p>' + item.desc + '</p>';
        html += '</div></li>';
      });
      html += '</ol>';
    }
    html += '</div>';

    html += '<div class="tour-detail-inclusions">';
    html += '<h2>What\'s included</h2>';
    html += '<ul class="inclusions-list">';
    if (tour.inclusions && tour.inclusions.length) {
      tour.inclusions.forEach(function (inc) {
        html += '<li>' + inc + '</li>';
      });
    } else {
      html += '<li>Accommodation</li><li>All meals</li><li>Transport</li><li>Tour Manager</li><li>Sightseeing</li>';
    }
    html += '</ul></div>';

    // Booking form (requires login)
    html += '<div class="request-callback tour-booking-callback">';
    html += '<h3>Book this tour</h3>';
    html += '<p>You must be logged in to place a booking request.</p>';
    html += '<form id="booking-form" class="callback-form">';
    html += '  <label for="booking-name">Full Name</label>';
    html += '  <input type="text" id="booking-name" placeholder="Enter your full name" required />';
    html += '  <label for="booking-email">Email</label>';
    html += '  <input type="email" id="booking-email" placeholder="Enter your email address" required autocomplete="email" />';
    html += '  <label for="booking-phone">Mobile Number</label>';
    html += '  <input type="tel" id="booking-phone" placeholder="Enter your mobile number" required inputmode="numeric" pattern="[0-9]{10}" maxlength="10" autocomplete="tel" />';
    html += '  <label for="booking-guests">Number of Guests</label>';
    html += '  <input type="number" id="booking-guests" placeholder="Number of guests" min="1" value="1" required />';
    html += '  <label for="booking-date">Preferred Travel Date</label>';
    html += '  <input type="date" id="booking-date" required />';
    html += '  <label for="booking-notes">Preferences / Special Requests (optional)</label>';
    html += '  <textarea id="booking-notes" placeholder="Any preferences or special requests (optional)"></textarea>';
    html += '  <button type="submit" class="btn-primary">Request Booking</button>';
    html += '  <p id="booking-status" style="margin:12px 0 0; color: var(--gray); font-size: 0.95rem;"></p>';
    html += '</form>';
    html += '</div>';

    html += '<div class="tour-detail-cta">';
    html += '<a href="tel:18003135555" class="btn-primary">Call 1800 313 5555 to book</a>';
    html += ' <a href="contact.html" class="btn-outline">Quick Enquiry</a>';
    html += ' <a href="packages.html' + (tour.destination ? '?destination=' + encodeURIComponent(tour.destination) : '') + '" class="tour-detail-back">← More ' + (destName || 'tours') + '</a>';
    html += '</div>';
    html += '</div></section>';

    return html;
  }

  function initBookingForm(tour) {
    var bookingForm = document.getElementById('booking-form');
    if (!bookingForm) return;

    // Helper to read logged-in user (same storage as other pages)
    function getLoggedInUser() {
      try {
        var raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }

    var statusEl = document.getElementById('booking-status');
    if (statusEl) statusEl.textContent = '';

    // Prefill + lock name/email for logged-in users
    var nameEl = document.getElementById('booking-name');
    var emailEl = document.getElementById('booking-email');
    var user = getLoggedInUser();
    if (user) {
      if (nameEl) {
        nameEl.value = user.username || user.name || '';
      }
      if (emailEl) {
        emailEl.value = user.email || '';
      }
    }

    bookingForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Require login / registration
      var currentUser = getLoggedInUser();
      if (!currentUser) {
        alert('Please login or register before booking this tour.');
        var authModal = document.getElementById('auth-modal');
        var loginContainer = document.getElementById('login-container');
        var registerContainer = document.getElementById('register-container');
        if (authModal && loginContainer && registerContainer) {
          authModal.style.display = 'block';
          loginContainer.style.display = 'block';
          registerContainer.style.display = 'none';
        }
        if (statusEl) statusEl.textContent = 'Login or register to continue with booking.';
        return;
      }

      var name = document.getElementById('booking-name').value.trim();
      var email = document.getElementById('booking-email').value.trim();
      var phone = document.getElementById('booking-phone').value.trim();
      var guests = document.getElementById('booking-guests').value;
      var travelDate = document.getElementById('booking-date').value;
      var notes = document.getElementById('booking-notes').value.trim();
      var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      var mobileRegex = /^[6-9]\d{9}$/;

      if (!name || !email || !phone || !guests || !travelDate) {
        if (statusEl) statusEl.textContent = 'Please fill all required fields.';
        return;
      }
      if (!emailRegex.test(email)) {
        if (statusEl) statusEl.textContent = 'Please enter a valid email address.';
        return;
      }
      if (!mobileRegex.test(phone)) {
        if (statusEl) statusEl.textContent = 'Please enter a valid 10-digit mobile number.';
        return;
      }

      if (statusEl) statusEl.textContent = 'Submitting your booking...';

      var payload = {
        tourSlug: tour.slug,
        tourName: tour.name,
        numGuests: guests,
        price: tour.price,  
        travelDate: travelDate,
        customerName: name,
        email: email,
        phone: phone,
        notes: notes
      };

      try {
        var res = await fetch((window.API_BASE || 'http://localhost:5000') + '/book-tour', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        var data = await res.json().catch(function () { return {}; });

        if (res.ok) {
          var bookingIdText = data.bookingId ? ('Booking ID: ' + data.bookingId) : '';
          if (statusEl) statusEl.textContent = 'Booking submitted successfully. ' + bookingIdText;
          alert('Booking request submitted successfully!\n' + bookingIdText);
          bookingForm.reset();
          // Keep guests default
          var guestsEl = document.getElementById('booking-guests');
          if (guestsEl) guestsEl.value = 1;
        } else {
          if (statusEl) statusEl.textContent = (data && data.message) ? data.message : 'Booking failed. Try again.';
        }
      } catch (err) {
        if (statusEl) statusEl.textContent = 'Cannot reach server. Start MongoDB, then run: python app.py in the backend folder.';
      }
    });
  }

  function init() {
    var slug = getQueryParam('tour');
    var loadingEl = document.getElementById('tour-detail-loading');
    var contentEl = document.getElementById('tour-detail-content');
    var notfoundEl = document.getElementById('tour-detail-notfound');

    if (!slug || typeof TOURS_DATA === 'undefined') {
      if (loadingEl) loadingEl.style.display = 'none';
      if (contentEl) contentEl.style.display = 'none';
      if (notfoundEl) notfoundEl.style.display = 'block';
      return;
    }

    var tour = TOURS_DATA.find(function (t) { return t.slug === slug; });
    if (!tour) {
      if (loadingEl) loadingEl.style.display = 'none';
      if (contentEl) contentEl.style.display = 'none';
      if (notfoundEl) notfoundEl.style.display = 'block';
      document.title = 'Tour not found | Veena World';
      return;
    }

    if (loadingEl) loadingEl.style.display = 'none';
    if (notfoundEl) notfoundEl.style.display = 'none';
    contentEl.innerHTML = renderDetail(tour);
    contentEl.style.display = 'block';
    initBookingForm(tour);
    document.title = tour.name + ' | India Tour Package – Veena World';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
