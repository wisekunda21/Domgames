/* Compatibility entry for old cached pages. The former minified game has been replaced in full. */
(function () {
  var script = document.createElement("script");
  script.type = "module";
  script.src = new URL("main.js", document.currentScript.src).href;
  document.head.appendChild(script);
})();
