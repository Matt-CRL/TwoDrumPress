{
    const wall = document.getElementById('wall'), items = [...wall.children];
    const box = document.querySelector('.chips'), chips = [...box.querySelectorAll('button')];
    let cat = 'all';
    const apply = () => {
        for (const li of items) li.hidden = cat !== 'all' && li.dataset.c !== cat;
        for (const b of chips) b.setAttribute('aria-pressed', String(b.dataset.c === cat));
    };
    for (const b of chips) b.addEventListener('click', () => { cat = b.dataset.c; apply(); });
    box.hidden = false;

    const dlg = document.getElementById('lb'), A = document.getElementById('lbA'), M = document.getElementById('lbM'), C = document.getElementById('lbC');
    let list = [], cur = 0, back = null;
    const fill = () => {
        const li = list[cur];
        A.replaceChildren(li.querySelector('.tile svg, .tile img').cloneNode(true));
        M.replaceChildren(li.querySelector('figcaption').cloneNode(true));
        dlg.setAttribute('aria-label', li.querySelector('h3').textContent);
        C.textContent = (cur + 1) + ' of ' + list.length;
    };
    const step = k => { cur = (cur + k + list.length) % list.length; fill(); };
    wall.addEventListener('click', e => {
        const t = e.target.closest('.tile');
        if (!t) return;
        list = items.filter(li => !li.hidden);
        cur = list.indexOf(t.closest('li'));
        back = t;
        fill();
        dlg.showModal();
    });
    document.getElementById('lbP').addEventListener('click', () => step(-1));
    document.getElementById('lbN').addEventListener('click', () => step(1));
    document.getElementById('lbX').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); });
    dlg.addEventListener('close', () => { if (back) back.focus(); });
}