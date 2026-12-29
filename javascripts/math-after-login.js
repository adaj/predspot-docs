// In the password-protected build the page text only exists after sign-in, when
// MathJax has already run: typeset the formulas once the content is decrypted.
(function () {
  var box = document.getElementById("mkdocs-decrypted-content");
  if (!box) return;
  function typeset() {
    var ready = window.MathJax && MathJax.startup && MathJax.startup.promise;
    if (!ready) return;
    ready.then(function () { return MathJax.typesetPromise([box]); });
  }
  new MutationObserver(function (_, observer) {
    if (!box.querySelector(".arithmatex")) return;
    observer.disconnect();
    typeset();
  }).observe(box, { childList: true, subtree: true });
})();
