/* Shared API origin so Live Server (127.0.0.1:5500) hits the same host on port 5000. */
(function () {
  var h = typeof location !== 'undefined' ? location.hostname : '';
  if (!h || h === 'file' || h === '') {
    window.API_BASE = 'http://localhost:5000';
  } else {
    window.API_BASE = 'http://' + h + ':5000';
  }
})();
