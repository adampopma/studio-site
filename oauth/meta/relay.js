// Meta's sign-in needs an https:// return address, but the studio runs on this PC at
// http://127.0.0.1. This page receives Meta's answer and passes it straight on, in your browser.
// It stores nothing, loads nothing else and sends nothing anywhere but your own PC.
(function () {
  "use strict";
  var DEFAULT_PORT = 8765;
  // Only the sign-in answer moves on; anything else in the address is dropped
  var KEEP = ["code", "state", "error", "error_code", "error_reason", "error_description"];

  var here = new URLSearchParams(window.location.search);
  // The studio puts its port in front of the state ("8765.<random>"), so this page knows where to go
  var match = /^(\d{4,5})\./.exec(here.get("state") || "");
  var port = match ? parseInt(match[1], 10) : DEFAULT_PORT;
  if (!(port >= 1024 && port <= 65535)) port = DEFAULT_PORT;

  var out = new URLSearchParams();
  KEEP.forEach(function (key) {
    var value = here.get(key);
    if (value !== null) out.set(key, value.slice(0, 2000));
  });
  var target = "http://127.0.0.1:" + port + "/oauth/callback/meta?" + out.toString();

  // Take the code out of this page's address and history before leaving
  try {
    window.history.replaceState(null, "", window.location.pathname);
  } catch (e) {
    /* not important */
  }
  var link = document.getElementById("go");
  if (link) link.setAttribute("href", target);
  window.location.replace(target);
})();
