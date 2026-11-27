// 言語の切り替えと、最新版の版名の表示。スクリプトが動かなくても日本語で全部読める。
(function () {
  var root = document.documentElement;
  var KEY = "aims-nu-lang";

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* 保存できなくても切り替えは効く */ }
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ja" || q === "en") return q;
    var s = stored();
    if (s === "ja" || s === "en") return s;
    var nav = (navigator.language || "ja").toLowerCase();
    return nav.indexOf("ja") === 0 ? "ja" : "en";
  }

  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var t = root.getAttribute("data-title-" + lang);
    if (t) document.title = t;
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
  }

  apply(initialLang());

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-set-lang]");
    if (!b) return;
    var lang = b.getAttribute("data-set-lang");
    apply(lang);
    store(lang);
  });

  // 最新版の版名と日付 (GitHub の公開の情報。取れなければ「最新版」のまま)
  var slots = document.querySelectorAll("[data-latest]");
  if (!slots.length || !window.fetch) return;
  fetch("https://api.github.com/repos/aims-nu/aims-nu.github.io/releases/latest", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.tag_name) return;
      var date = (rel.published_at || "").slice(0, 10);
      for (var i = 0; i < slots.length; i++) {
        slots[i].textContent = rel.tag_name + (date ? " (" + date + ")" : "");
      }
    })
    .catch(function () { /* 表示はそのまま */ });
})();
