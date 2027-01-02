(() => {
    const button = document.querySelector('.shop-coupon');
    const label = button.querySelector('span');
    const code = button.querySelector('b');
    const originalLabel = label.textContent;
    let resetTimer;

    button.setAttribute('aria-label', '复制优惠码 ' + code.textContent);

    // 部分嵌入式浏览器不允许 iframe 使用 Clipboard API，保留选区以便手动复制。
    function copySelection() {
        const selection = window.getSelection();
        selection.selectAllChildren(code);
        try {
            if (document.execCommand('copy')) {
                selection.removeAllRanges();
                return true;
            }
        } catch {
            // 浏览器禁止自动复制。
        }
        return false;
    }

    button.addEventListener('click', async () => {
        restartAutoplay();
        clearTimeout(resetTimer);
        let copied;
        try {
            await navigator.clipboard.writeText(code.textContent);
            copied = true;
        } catch {
            copied = copySelection();
        }

        label.textContent = copied ? '已复制' : '请手动复制';
        button.dataset.state = copied ? 'copied' : 'manual';
        resetTimer = setTimeout(() => {
            label.textContent = originalLabel;
            delete button.dataset.state;
        }, copied ? 1800 : 4000);
    });
})();
