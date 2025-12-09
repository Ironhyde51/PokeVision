
function toggleMenu(menu) {
    menu.classList.toggle('hidden');
}



function bindMobileMenuToggle() {
    let button = document.getElementById('mobileMenuBtn');
    let menu = document.getElementById('mobileMenu');

    if (button === null || button === undefined) return;
    if (menu === null || menu === undefined) return;

    button.onclick = function () {
        toggleMenu(menu);
    };
}



function bindMobileTypesToggle() {
    let button = document.getElementById('mobileTypesBtn');
    let list = document.getElementById('mobileTypesList');
    function toggle() {
        list.classList.toggle('hidden');
    }

    if (button === null || button === undefined) return;
    if (list === null || list === undefined) return;

    button.onclick = toggle;
}



function bindPageLoaderLinks() {
    let anchors = document.querySelectorAll('a[href]');
    for (let i = 0; i < anchors.length; i++) {
        setupAnchorLoader(anchors[i]);
    }
}



function setupAnchorLoader(anchor) {
    let href = anchor.getAttribute('href');
    if (href === null || href === undefined) return;

    if (isIgnoredLink(href)) return;

    anchor.onclick = function (event) {
        prevent(event);
        showLoaderAndNavigate(href);
        return false;
    };
}



function isIgnoredLink(href) {
    if (href === '#') return true;
    if (href.indexOf('mailto:') === 0) return true;
    if (href.indexOf('javascript:') === 0) return true;
    return false;
}



function prevent(event) {
    if (event === null || event === undefined) {
        return;
    }

    if (event.preventDefault === null || event.preventDefault === undefined) {
        return;
    }
    event.preventDefault();
}



function setupNavbarInteractivity() {
    bindMobileMenuToggle();
    bindMobileTypesToggle();
    bindPageLoaderLinks();
    bindUnloadLoader();
}
