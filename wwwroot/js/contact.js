{
    const b = document.getElementById('copy'), m = document.getElementById('cmsg');
    b.hidden = false;
    b.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText('hello@twodrum.example'); m.textContent = 'Email address copied.'; }
        catch (e) { m.textContent = 'Copying is blocked here. Select the address instead.'; }
    });
    const rows = document.querySelectorAll('.hours tbody th');
    rows[[4, 0, 0, 0, 1, 2, 3][new Date().getDay()]].insertAdjacentHTML('beforeend', ' <span class="today">Today</span>');
}