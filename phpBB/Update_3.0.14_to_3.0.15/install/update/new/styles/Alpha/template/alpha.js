(function () {
    'use strict';

    document.documentElement.classList.add('alpha-ready');

    function isDesktop() {
        return window.matchMedia('(min-width: 769px)').matches;
    }

    function syncHeaderSearch() {
        var box = document.getElementById('search-box');
        var form = document.getElementById('search');
        var headerInner = document.querySelector('.site-header-inner');
        var navbarTools = document.querySelector('.navbar-tools');
        var headerTools = document.querySelector('.header-tools');

        if (form) {
            form.classList.remove('search-form-hidden');
            form.classList.add('search-form-visible');
        }

        if (!box || !navbarTools || !headerInner) {
            return;
        }

        if (isDesktop()) {
            if (box.parentNode !== headerInner) {
                if (headerTools) {
                    headerInner.insertBefore(box, headerTools);
                } else {
                    headerInner.appendChild(box);
                }
            }
        } else if (box.parentNode !== navbarTools) {
            navbarTools.insertBefore(box, navbarTools.firstChild);
        }
    }

    function initHeaderAvatars() {
        document.querySelectorAll('.header-avatar').forEach(function (el) {
            if (el.querySelector('img')) {
                return;
            }

            var name = (el.textContent || '').trim();
            el.textContent = name ? name.charAt(0).toUpperCase() : '';
        });
    }

    function setInfoToggleIcon(button, collapsed) {
        var use = button.querySelector('use');
        var href = collapsed ? '#icon-plus' : '#icon-minus';
        if (use) {
            use.setAttribute('href', href);
            use.setAttribute('xlink:href', href);
        }
        button.classList.toggle('is-collapsed', collapsed);
        button.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }

    function toggleInfoTarget(toggle) {
        if (!toggle) {
            return;
        }

        var targetId = toggle.getAttribute('data-target');
        var target = targetId ? document.getElementById(targetId) : null;
        if (!target) {
            return;
        }

        var collapsed = !target.classList.contains('is-collapsed');
        target.classList.toggle('is-collapsed', collapsed);
        setInfoToggleIcon(toggle, collapsed);
    }

    document.addEventListener('click', function (e) {
        var toggle = e.target.closest ? e.target.closest('.whats-going-on .info-toggle') : null;
        if (!toggle) {
            var header = e.target.closest ? e.target.closest('.whats-going-on > .forum-header, .whats-going-on .info-subtitle') : null;
            if (header && !(e.target.closest && e.target.closest('a'))) {
                toggle = header.querySelector('.info-toggle');
            }
        }

        if (!toggle) {
            return;
        }

        if (e.target.closest && e.target.closest('a')) {
            return;
        }

        e.preventDefault();
        toggleInfoTarget(toggle);
    });

    function initAlpha() {
        initHeaderAvatars();
        syncHeaderSearch();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAlpha);
    } else {
        initAlpha();
    }

    window.addEventListener('resize', syncHeaderSearch);
})();
