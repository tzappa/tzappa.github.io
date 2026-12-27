/* Bulgarian/English switch for the pages written in English. Load it in <head>.
   data-bg holds an element's Bulgarian text, data-bg-placeholder and data-bg-label its attributes. */
(function () {
    'use strict';
    // language: address, then the last choice (shared with the maps), then the browser
    var KEY = 'world-map-lang', asked = new URLSearchParams(location.search).get('lang'), l = asked;
    try { l = l || localStorage.getItem(KEY); } catch (e) {}
    if (l !== 'bg' && l !== 'en') l = /^bg/i.test(navigator.language) ? 'bg' : 'en';
    document.documentElement.lang = l;

    var BG = l === 'bg';
    window.t = function (bg, en) { return BG ? bg : en; };

    document.addEventListener('DOMContentLoaded', function () {
        var each = function (sel, f) { Array.prototype.forEach.call(document.querySelectorAll(sel), f); };
        if (BG) {
            each('[data-bg]', function (e) { e.textContent = e.getAttribute('data-bg'); });
            each('[data-bg-placeholder]', function (e) { e.placeholder = e.getAttribute('data-bg-placeholder'); });
            each('[data-bg-label]', function (e) { e.setAttribute('aria-label', e.getAttribute('data-bg-label')); });
        }
        // links between the pages keep the language
        each('a[href$=".html"]', function (a) { a.setAttribute('href', a.getAttribute('href') + '?lang=' + l); });
        each('#lang', function (a) {
            var other = BG ? 'en' : 'bg';
            a.lang = a.hreflang = other;
            a.href = '?lang=' + other;
            a.textContent = BG ? 'EN' : 'БГ';
            a.title = BG ? 'English' : 'Български';
            a.setAttribute('aria-label', a.title);
            a.addEventListener('click', function () { try { localStorage.setItem(KEY, other); } catch (e) {} });
        });
    });
})();
