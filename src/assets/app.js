/* app.js — i18n engine, language persistence, mobile menu, in-page nav.
   No dependencies. Works from file:// and over HTTPS. */
(function () {
  "use strict";
  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "ru";
  var STORE_KEY = "lang";

  function dict(code) {
    return (window.I18N && window.I18N[code]) || {};
  }

  function readStored() {
    try {
      var v = window.localStorage.getItem(STORE_KEY);
      return LANGS.indexOf(v) !== -1 ? v : null;
    } catch (e) {
      return null; // private mode / blocked storage
    }
  }

  function writeStored(code) {
    try { window.localStorage.setItem(STORE_KEY, code); } catch (e) { /* ignore */ }
  }

  function applyLang(code) {
    if (LANGS.indexOf(code) === -1) code = DEFAULT_LANG;
    var d = dict(code);

    // text nodes
    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute("data-i18n");
      if (d[key] != null) textNodes[i].textContent = d[key];
    }

    // attributes: data-i18n-attr="alt:key,aria-label:key2"
    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var spec = attrNodes[j].getAttribute("data-i18n-attr");
      var pairs = spec.split(",");
      for (var k = 0; k < pairs.length; k++) {
        var parts = pairs[k].split(":");
        if (parts.length === 2) {
          var attr = parts[0].trim();
          var akey = parts[1].trim();
          if (d[akey] != null) attrNodes[j].setAttribute(attr, d[akey]);
        }
      }
    }

    document.documentElement.setAttribute("lang", code);

    // reflect pressed state on language buttons
    var btns = document.querySelectorAll("[data-lang]");
    for (var b = 0; b < btns.length; b++) {
      var active = btns[b].getAttribute("data-lang") === code;
      btns[b].setAttribute("aria-pressed", active ? "true" : "false");
    }

    writeStored(code);
  }

  function setLang(code) { applyLang(code); }

  function initLangButtons() {
    var btns = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        setLang(ev.currentTarget.getAttribute("data-lang"));
      });
    }
  }

  function initMenu() {
    var toggle = document.querySelector('[data-testid="menu"]');
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function closeMenu(returnFocus) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // close after choosing a destination
    var links = nav.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () { closeMenu(false); });
    }

    // Escape closes the menu and returns focus to the toggle
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) closeMenu(true);
    });

    // reset state when the viewport grows past the mobile breakpoint
    if (window.matchMedia) {
      var mq = window.matchMedia("(min-width: 761px)");
      var onChange = function (ev) { if (ev.matches) closeMenu(false); };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function initYear() {
    var y = document.querySelector("[data-year]");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(readStored() || DEFAULT_LANG);
    initLangButtons();
    initMenu();
    initYear();
  });

  // expose for manual/debug use
  window.setLang = setLang;
})();
