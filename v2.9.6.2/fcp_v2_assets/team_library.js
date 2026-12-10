// team_library.js — teams entered by hand (V2.9.6.2)
// Remembers name, logo, colours and kit pattern of every team typed into the Dock, and shows them in a
// full-dock picker. Kept in IndexedDB: localStorage (5 MB) is shared with the logo cache and all settings.
// This module never reads or writes the Data Source settings.

const DB_NAME = 'fcpTeamLibrary';
const STORE = 'teams';
const LOGO_PX = 360;
export const LOGO_PREFIX = 'teamlib_'; // logoFile value of a logo kept here (short, unlike the image itself)

const TEXT = {
    th: {
        pick: t => `เลือกทีม ${t}`, search: 'ค้นหาชื่อทีม', manage: 'ลบทีม', done: 'เสร็จ', close: 'ปิด', again: 'กดอีกครั้งเพื่อลบ',
        empty: 'ยังไม่มีทีมที่บันทึกไว้\nพิมพ์ชื่อทีมบนการ์ดทีม แล้วระบบจะจำชื่อ โลโก้ และสีเสื้อให้เอง', none: 'ไม่พบทีมที่ค้นหา',
        badImage: 'เปิดไฟล์รูปนี้ไม่ได้ ลองใช้ไฟล์ PNG หรือ JPG', noSave: 'บันทึกทีมลงเครื่องไม่ได้ ทีมนี้จะหายเมื่อปิด Dock',
        cancel: 'ยกเลิก', logoTip: 'กดเพื่อเลือกโลโก้', teamsTip: 'เลือกจากทีมที่บันทึกไว้',
    },
    en: {
        pick: t => `Choose team ${t}`, search: 'Search teams', manage: 'Delete teams', done: 'Done', close: 'Close', again: 'Press again to delete',
        empty: 'No saved teams yet\nType a team name on a team card. Its name, logo and colours are then remembered.', none: 'No team found',
        badImage: 'This image cannot be opened. Try a PNG or JPG file.', noSave: 'Could not save the team. It will be gone when the Dock closes.',
        cancel: 'Cancel', logoTip: 'Press to choose a logo', teamsTip: 'Choose a saved team',
    },
};

// "/" is a line break in a team name, so "Bangkok/FC" and "Bangkok FC" are the same team.
export const teamKey = name => String(name || '').replace(/[\s/]+/g, '').toLowerCase();

const hash = text => {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36) + text.length.toString(36);
};

const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (tag === 'button') node.type = 'button';
    if (text !== undefined) node.textContent = text;
    return node;
};

// hooks: lang(), toast(msg, type), isDefaultName(name), initials(name), logoSrc(logoFile), onPick(team, record)
export function createTeamLibrary(hooks) {
    const teams = new Map(); // key -> record
    const logos = new Map(); // logoFile token -> data URL
    const t = () => TEXT[hooks.lang()] || TEXT.th;
    let db = null;
    let warned = false;

    const warnNoSave = (e) => {
        console.error('[Teams] save failed', e);
        if (!warned) hooks.toast(t().noSave, 'error');
        warned = true;
    };
    const ready = new Promise((resolve) => {
        try {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'key' });
            req.onerror = () => { console.error('[Teams] open failed', req.error); resolve(); };
            req.onsuccess = () => {
                db = req.result;
                const all = db.transaction(STORE).objectStore(STORE).getAll();
                all.onerror = () => resolve();
                all.onsuccess = () => {
                    all.result.forEach(r => {
                        if (r.logoData) logos.set(r.logoFile, r.logoData);
                        if (!teams.has(r.key)) teams.set(r.key, r);
                    });
                    resolve();
                };
            };
        } catch (e) { console.error('[Teams] open failed', e); resolve(); }
    });
    const write = (action) => ready.then(() => {
        if (!db) throw new Error('no database');
        const tx = db.transaction(STORE, 'readwrite');
        tx.onabort = () => warnNoSave(tx.error);
        action(tx.objectStore(STORE));
    }).catch(warnNoSave);

    const addLogo = (dataUrl) => {
        const token = LOGO_PREFIX + hash(dataUrl);
        logos.set(token, dataUrl);
        return token;
    };
    const get = name => teams.get(teamKey(name));
    const put = (record) => {
        teams.set(record.key, record);
        write(store => store.put(record));
    };
    // Adds the team, or updates the one with the same name.
    const save = (data) => {
        const key = teamKey(data.name);
        if (!key || hooks.isDefaultName(data.name)) return;
        put({ ...teams.get(key), ...data, key, logoData: logos.get(data.logoFile) || '', used: Date.now() });
    };
    // Called on every team update: follows colour / pattern changes of a saved team.
    const follow = (name, look) => {
        const old = get(name);
        if (old && Object.keys(look).some(k => old[k] !== look[k])) put({ ...old, ...look });
    };
    const remove = (key) => {
        teams.delete(key);
        write(store => store.delete(key));
    };
    const usesFile = file => [...teams.values()].some(r => r.logoFile === file);

    // --- Logo file -> small data URL
    const readImage = (file) => new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const w = img.naturalWidth || LOGO_PX, h = img.naturalHeight || LOGO_PX;
            const scale = Math.min(1, LOGO_PX / Math.max(w, h));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(w * scale));
            canvas.height = Math.max(1, Math.round(h * scale));
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            const webp = canvas.toDataURL('image/webp', 0.92);
            resolve(webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/png'));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
        img.src = url;
    });
    const chooseLogo = (onToken) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = async () => {
            const file = input.files[0];
            if (!file) return;
            let data;
            try { data = await readImage(file); } catch (e) { return hooks.toast(t().badImage, 'error'); }
            onToken(addLogo(data));
        };
        input.click();
    };

    // --- Question dialog: resolves with the chosen value, or null when cancelled
    const ask = (title, body, choices) => new Promise((resolve) => {
        const box = el('div', 'tl-dialog');
        const card = el('div');
        const finish = (value) => {
            window.removeEventListener('keydown', onKey, true);
            box.remove();
            resolve(value);
        };
        // Dock hotkeys (score, clock) must not fire while a question is open.
        const onKey = (e) => { e.stopPropagation(); if (e.key === 'Escape') finish(null); };
        card.append(el('h3', '', title), el('p', '', body));
        [...choices, { value: null, label: t().cancel }].forEach((c, i) => {
            const b = el('button', 'tl-btn' + (i === 0 ? ' primary' : ''), c.label);
            b.onclick = () => finish(c.value);
            card.append(b);
        });
        box.append(card);
        document.body.append(box);
        window.addEventListener('keydown', onKey, true);
        // Not the first choice: the Enter that confirmed the name must never answer the question too.
        box.tabIndex = -1;
        box.focus();
    });

    // --- Picker
    let ui = null;
    let side = 'A';
    let managing = false;
    const onPickerKey = (e) => {
        e.stopPropagation();
        if (e.key === 'Escape') close();
        // Enter in the search box picks the only team left.
        if (e.key === 'Enter' && e.target === ui.search && !managing) {
            const tiles = ui.grid.querySelectorAll('.tl-tile');
            if (tiles.length === 1) tiles[0].click();
        }
    };
    const close = () => {
        ui.root.classList.remove('is-open');
        window.removeEventListener('keydown', onPickerKey, true);
    };
    const tile = (r) => {
        const b = el('button', 'tl-tile');
        const label = r.name.replace(/\//g, ' ');
        const logo = el('div', 'tl-logo');
        const showInitials = () => logo.replaceChildren(el('b', '', hooks.initials(label)));
        const src = r.logoData || hooks.logoSrc(r.logoFile);
        if (src) {
            const img = el('img');
            img.alt = '';
            img.onerror = showInitials;
            img.src = src;
            logo.append(img);
        } else showInitials();
        const name = el('div', 'tl-name', label);
        const colors = el('div', 'tl-colors');
        [r.color1, r.color2, r.color3].filter(Boolean).forEach(c => {
            const i = el('i');
            i.style.background = c;
            colors.append(i);
        });
        b.append(logo, name, colors);
        b.onclick = () => {
            if (!managing) { close(); hooks.onPick(side, r); return; }
            if (b.classList.contains('is-asking')) { remove(r.key); render(); return; }
            b.classList.add('is-asking');
            name.textContent = t().again;
        };
        return b;
    };
    const render = () => {
        const want = teamKey(ui.search.value);
        const list = [...teams.values()].filter(r => r.key.includes(want)).sort((a, b) => (b.used || 0) - (a.used || 0));
        if (!teams.size) managing = false;
        ui.root.classList.toggle('is-managing', managing);
        ui.manage.classList.toggle('is-on', managing);
        ui.manage.textContent = managing ? t().done : t().manage;
        ui.manage.hidden = !teams.size;
        ui.grid.replaceChildren(...(list.length ? list.map(tile) : [el('div', 'tl-empty', teams.size ? t().none : t().empty)]));
    };
    const build = () => {
        const root = el('div', 'tl-overlay');
        const head = el('div', 'tl-head');
        const tools = el('div', 'tl-tools');
        ui = { root, title: el('h3'), manage: el('button', 'tl-btn'), closeBtn: el('button', 'tl-btn'), search: el('input', 'tl-search'), grid: el('div', 'tl-grid') };
        root.setAttribute('role', 'dialog');
        head.append(ui.title, ui.manage, ui.closeBtn);
        tools.append(ui.search);
        root.append(head, tools, ui.grid);
        ui.closeBtn.onclick = close;
        ui.manage.onclick = () => { managing = !managing; render(); };
        ui.search.oninput = render;
        document.body.append(root);
    };
    const open = async (team) => {
        await ready;
        if (!ui) build();
        side = team;
        managing = false;
        ui.title.textContent = t().pick(team);
        ui.closeBtn.textContent = t().close;
        ui.search.placeholder = t().search;
        ui.search.value = '';
        render();
        ui.root.classList.add('is-open');
        window.addEventListener('keydown', onPickerKey, true);
        ui.search.focus();
    };

    return { ready, get, save, follow, remove, usesFile, addLogo, logo: token => logos.get(token) || '', chooseLogo, ask, open, text: t };
}
