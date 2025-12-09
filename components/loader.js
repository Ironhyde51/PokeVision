
function showLoaderAndNavigate(href) {
    showLoader();
    setTimeout(function () {
        window.location.href = href;
    }, 1000);
}



function showLoaderFor(milliseconds, callbackFunction) {
    showLoader();
    hideLoaderAfter(milliseconds, callbackFunction);
}



function showLoader() {
    let loader = document.getElementById('pageLoader');
    if (loader) {
        loader.classList.remove('hidden');
        loader.classList.add('flex');
    }
}



function hideLoaderAfter(milliseconds, callbackFunction) {
    setTimeout(function () {
        hideLoader();
        if (callbackFunction) {
            callbackFunction();
        }
    }, milliseconds);
}



function hideLoader() {
    let loader = document.getElementById('pageLoader');
    if (loader) {
        loader.classList.remove('flex');
        loader.classList.add('hidden');
    }
}



function bindUnloadLoader() {
    let loader = document.getElementById('pageLoader');
    if (loader) {
        window.onbeforeunload = function () {
            loader.classList.remove('hidden');
            loader.classList.add('flex');
        };
    }
}
