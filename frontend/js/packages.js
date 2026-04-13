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

  function renderTourCard(tour) {
    var priceStr = formatPrice(tour.price);
    var badgeHtml = tour.badge ? '<span class="tour-badge">' + tour.badge + '</span>' : '';
    return (
      '<article class="tour-card">' +
        '<div class="tour-card-image" style="background-image: url(\'' + tour.image + '\')"></div>' +
        '<div class="tour-card-body">' +
          badgeHtml +
          '<h3>' + tour.name + '</h3>' +
          '<p class="tour-days">' + tour.days + ' Days · Multiple departures</p>' +
          '<ul class="tour-includes">' +
            '<li>Tour Manager</li><li>Transport</li><li>Meals</li><li>Hotel</li>' +
          '</ul>' +
          '<div class="tour-price">' +
            '<span class="from">Starts from</span>' +
            '<span class="amount">₹' + priceStr + '</span>' +
            '<span class="per">/ per person</span>' +
          '</div>' +
          '<a href="tour-detail.html?tour=' + encodeURIComponent(tour.slug) + '" class="btn-primary btn-block">View Details</a>' +
        '</div>' +
      '</article>'
    );
  }

  function initPackagesPage() {
    var container = document.getElementById('tour-cards-container');
    if (!container || typeof TOURS_DATA === 'undefined') return;

    var destinationSlug = getQueryParam('destination');
    var tours = TOURS_DATA;
    var sectionTitle = document.getElementById('packages-section-title');
    var heroTitle = document.getElementById('packages-hero-title');
    var heroDesc = document.getElementById('packages-hero-desc');
    var priceBands = document.getElementById('packages-price-bands');
    var noToursMsg = document.getElementById('no-tours-message');

    var searchQuery = getQueryParam('search').trim().toLowerCase();

    if (destinationSlug && typeof DESTINATION_NAMES !== 'undefined' && DESTINATION_NAMES[destinationSlug]) {
      tours = TOURS_DATA.filter(function (t) { return t.destination === destinationSlug; });
      var destName = DESTINATION_NAMES[destinationSlug];
      if (heroTitle) heroTitle.textContent = destName + ' Tour Packages';
      if (heroDesc) heroDesc.textContent = 'Handcrafted ' + destName + ' holiday packages. All-inclusive tours with Tour Manager, transport, meals & hotels.';
      if (sectionTitle) sectionTitle.textContent = destName + ' Tours';
      if (priceBands) priceBands.style.display = 'none';
    } else if (searchQuery) {
      tours = TOURS_DATA.filter(function (t) {
        var nameMatch = t.name.toLowerCase().indexOf(searchQuery) > -1;
        var destName = (typeof DESTINATION_NAMES !== 'undefined' && DESTINATION_NAMES[t.destination]) ? DESTINATION_NAMES[t.destination].toLowerCase() : '';
        var destMatch = destName.indexOf(searchQuery) > -1;
        return nameMatch || destMatch;
      });
      if (heroTitle) heroTitle.textContent = 'Search results';
      if (heroDesc) heroDesc.textContent = 'Showing tours related to "' + searchQuery + '".';
      if (sectionTitle) sectionTitle.textContent = 'Search Results';
      if (priceBands) priceBands.style.display = 'none';
    }

    if (tours.length === 0) {
      if (noToursMsg) noToursMsg.style.display = 'block';
      container.innerHTML = '';
    } else {
      if (noToursMsg) noToursMsg.style.display = 'none';
      container.innerHTML = tours.map(renderTourCard).join('');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPackagesPage);
  } else {
    initPackagesPage();
  }
})();
