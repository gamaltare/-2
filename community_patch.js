
// Wrapper to hook into showPage
document.addEventListener('DOMContentLoaded', () => {
    if (typeof showPage === 'function') {
        const originalShowPage = window.showPage;
        window.showPage = function (pageName) {
            if (originalShowPage) originalShowPage(pageName);
            if (pageName === 'community') {
                if (typeof cp_init === 'function') {
                    cp_init();
                } else {
                    console.error('cp_init not found. Check if javescript.js loaded correctly.');
                }
            }
        };
        console.log('Community Patch applied to showPage');
    } else {
        console.error('showPage not found! script load order issue?');
    }
});
