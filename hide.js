// ==UserScript==
// @name         隐藏仓库
// @match        https://github.com/*
// @grant        none
// ==/UserScript==

const hide = () => {
    document.querySelectorAll('a[href$="/SherlockChiang/Gemini-mi"], a[href$="/yaoiwi/VpnAutoSwitch"]').forEach(a => {
        const li = a.closest('li');
        if (li) li.style.display = 'none';
    });
};

new MutationObserver(hide).observe(document.documentElement, { childList: true, subtree: true });
hide();
