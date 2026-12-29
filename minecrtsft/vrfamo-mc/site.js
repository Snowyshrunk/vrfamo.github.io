'use strict';
document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
        const status = document.getElementById('copy-status');
        try {
            if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(button.dataset.copy);
            status.textContent = 'Server address copied.';
        } catch {
            const address = document.getElementById('server-address');
            const selected = window.getSelection();
            if (address && selected) {
                const range = document.createRange();
                range.selectNodeContents(address);
                selected.removeAllRanges();
                selected.addRange(range);
            }
            status.textContent = 'Select and copy mc.vrfamo.com manually.';
        }
    });
});
const q = document.getElementById('command-search');
if (q) {
    const rows = Array.from(document.querySelectorAll('[data-command]'));
    const count = document.getElementById('command-count');
    const empty = document.getElementById('no-results');
    const filter = () => {
        const needle = q.value.trim().toLowerCase();
        let n = 0;
        rows.forEach(row => {
            const found = row.textContent.toLowerCase().includes(needle);
            row.hidden = !found;
            if (found) n++
        });
        count.textContent = n + ' of ' + rows.length + ' command groups';
        empty.hidden = n !== 0;
    };
    q.addEventListener('input', filter);
    filter();
}