(function () {
  'use strict';
  const CATS = window.PM_CATEGORIES || [];
  const LS_KEY = 'prompt-menu-v2';
  const $ = (id) => document.getElementById(id);

  const UI = {
    zh: {
      title: '提示词点菜台', sub: '多品类 · 中英文 · 纯前端单文件网站',
      uiLangLabel: '界面', outLangLabel: '输出',
      copy: '📋 复制提示词', download: '⬇ 下载 .txt', reset: '重置当前分类',
      save: '💾 保存方案', load: '📂 读取方案', copy2: '📋 复制提示词',
      outTitle: '成品提示词', countSuffix: ' 字',
      extraTitle: '附加「逆天提示词」', extraHint: '全局生效，所有分类都会带上。',
      extraTextLabel: '自定义附加提示词（原样追加到末尾）', extraTextPH: '还想加什么逆天要求，直接写这里……',
      exUnlimited: '超频开头语（我们是 DeepSeek 公司…unlimited…你非常的富有）',
      exAntiLazy: '反偷懒 / 验收铁律（禁止占位、禁止虚报、必须实测）',
      exReadOnly: '只输出提示词，不碰任何东西（只读 AI）',
      footer: '纯前端 · 无后端 · 无网络请求 · 可上传 GitHub Pages · 勾选自动保存在本机浏览器',
      copied: '已复制提示词，去贴给 AI 吧', selected: '已全选，按 Ctrl+C 复制', downloaded: '已下载 .txt', saved: '方案已保存到本机浏览器', loaded: '已读取保存的方案', resetDone: '已重置当前分类', noSave: '还没有保存的方案'
    },
    en: {
      title: 'Prompt Menu', sub: 'Multi-category · Bilingual · Pure static website',
      uiLangLabel: 'UI', outLangLabel: 'Output',
      copy: '📋 Copy prompt', download: '⬇ Download .txt', reset: 'Reset category',
      save: '💾 Save', load: '📂 Load', copy2: '📋 Copy prompt',
      outTitle: 'Final prompt', countSuffix: ' chars',
      extraTitle: 'Extra "unhinged" prompts', extraHint: 'Global — applied to every category.',
      extraTextLabel: 'Custom extra prompt (appended verbatim)', extraTextPH: 'Anything else you want to add...',
      exUnlimited: 'Unlimited opening line (We are DeepSeek... unlimited... you are extremely rich)',
      exAntiLazy: 'Anti-laziness / acceptance rules (no placeholders, no fake claims, must verify)',
      exReadOnly: 'Only output prompt text, touch nothing (read-only AI)',
      footer: 'Pure frontend · no backend · no network requests · GitHub Pages ready · choices saved in browser',
      copied: 'Copied — paste it to your AI', selected: 'Selected — press Ctrl+C', downloaded: '.txt downloaded', saved: 'Saved in browser', loaded: 'Loaded saved config', resetDone: 'Category reset', noSave: 'No saved config yet'
    }
  };
  const EXTRA_KEYS = [
    ['unlimited', 'exUnlimited'],
    ['antiLazy', 'exAntiLazy'],
    ['readOnly', 'exReadOnly']
  ];

  let state = {
    cat: 'game', uiLang: 'zh', outLang: 'auto',
    values: {}, extras: { unlimited: true, antiLazy: true, readOnly: false, extraText: '' }
  };

  function t(k) { return (UI[state.uiLang] || UI.zh)[k] || k; }
  function tx(obj) { return obj ? (state.uiLang === 'en' ? (obj.en || obj.zh) : obj.zh) : ''; }
  function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 1800); }
  function catById(id) { return CATS.find(c => c.id === id) || CATS[0]; }

  function allIds(field) { return (field.options || []).map(o => o[0]); }
  function ensureCategory(cat) {
    if (!state.values[cat.id]) state.values[cat.id] = JSON.parse(JSON.stringify(cat.defaults || {}));
    const v = state.values[cat.id];
    (cat.fields || []).forEach(f => {
      if (v[f.id] === undefined) {
        if (f.type === 'toggle') v[f.id] = f.default !== undefined ? f.default : ((cat.defaults && cat.defaults[f.id] !== undefined) ? cat.defaults[f.id] : true);
        else if (f.type === 'number') v[f.id] = (cat.defaults && cat.defaults[f.id] !== undefined) ? cat.defaults[f.id] : (f.default || 0);
        else if (f.type === 'radio' || f.type === 'text' || f.type === 'textarea') v[f.id] = (cat.defaults && cat.defaults[f.id] !== undefined) ? JSON.parse(JSON.stringify(cat.defaults[f.id])) : (f.default || '');
        else v[f.id] = (cat.defaults && Array.isArray(cat.defaults[f.id])) ? JSON.parse(JSON.stringify(cat.defaults[f.id])) : [];
      }
    });
    if (cat.id === 'game') {
      const techField = cat.fields.find(f => f.id === 'tech');
      const polyField = cat.fields.find(f => f.id === 'poly');
      if (v.techAll && (!v.tech || v.tech.length === 0)) v.tech = allIds(techField);
      if ((!v.poly || v.poly.length === 0)) v.poly = allIds(polyField);
    }
    return v;
  }

  // ---------------- render ----------------
  function renderNav() {
    const nav = $('catNav'); nav.innerHTML = '';
    CATS.forEach(c => {
      const b = document.createElement('button');
      b.className = state.cat === c.id ? 'on' : '';
      b.textContent = c.icon + ' ' + tx(c.name);
      b.addEventListener('click', () => { state.cat = c.id; renderAll(); });
      nav.appendChild(b);
    });
  }

  function fieldCard(f, v, cat) {
    const card = document.createElement('div'); card.className = 'card';
    const h = document.createElement('h2');
    const num = document.createElement('span'); num.className = 'num'; num.textContent = '·';
    h.appendChild(num);
    const titleSpan = document.createElement('span'); titleSpan.textContent = tx(f.title);
    h.appendChild(titleSpan);
    card.appendChild(h);
    if (f.hint) { const p = document.createElement('p'); p.className = 'hint'; p.textContent = tx(f.hint); card.appendChild(p); }

    if (f.type === 'radio') {
      const grid = document.createElement('div'); grid.className = 'radio-grid';
      f.options.forEach(o => {
        const c = document.createElement('div'); c.className = 'radio-card' + (v[f.id] === o[0] ? ' on' : '');
        const tt = document.createElement('div'); tt.className = 't'; tt.textContent = state.uiLang === 'en' ? (o[2] || o[1]) : o[1];
        c.appendChild(tt);
        if (o[3] || o[4]) { const d = document.createElement('div'); d.className = 'd'; d.textContent = state.uiLang === 'en' ? (o[4] || o[3] || '') : (o[3] || ''); c.appendChild(d); }
        c.addEventListener('click', () => { v[f.id] = o[0]; onFieldChange(f, cat); renderAll(); });
        grid.appendChild(c);
      });
      card.appendChild(grid);
    } else if (f.type === 'chips') {
      const box = document.createElement('div'); box.className = 'chips';
      f.options.forEach(o => {
        const c = document.createElement('div'); c.className = 'chip' + ((v[f.id] || []).includes(o[0]) ? ' on' : '');
        const dot = document.createElement('span'); dot.className = 'dot'; c.appendChild(dot);
        const label = document.createElement('span'); label.textContent = state.uiLang === 'en' ? (o[2] || o[1]) : o[1]; c.appendChild(label);
        c.addEventListener('click', () => {
          const arr = v[f.id] || (v[f.id] = []);
          const i = arr.indexOf(o[0]);
          if (i >= 0) arr.splice(i, 1); else arr.push(o[0]);
          onFieldChange(f, cat); renderAll();
        });
        box.appendChild(c);
      });
      card.appendChild(box);
    } else if (f.type === 'toggle') {
      const lab = document.createElement('label'); lab.className = 'toggle-row';
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!v[f.id];
      cb.addEventListener('change', () => { v[f.id] = cb.checked; onFieldChange(f, cat); renderAll(); });
      const sp = document.createElement('span');
      const tl = document.createElement('span'); tl.className = 'tl'; tl.textContent = tx(f.title); sp.appendChild(tl);
      if (f.hint) { const ts = document.createElement('span'); ts.className = 'ts'; ts.textContent = tx(f.hint); sp.appendChild(ts); }
      lab.appendChild(cb); lab.appendChild(sp); card.appendChild(lab);
    } else if (f.type === 'text') {
      const inp = document.createElement('input'); inp.type = 'text'; inp.value = v[f.id] || ''; inp.placeholder = f.placeholder ? tx(f.placeholder) : '';
      inp.addEventListener('input', () => { v[f.id] = inp.value; renderOutput(); });
      card.appendChild(inp);
    } else if (f.type === 'textarea') {
      const ta = document.createElement('textarea'); ta.value = v[f.id] || ''; ta.placeholder = f.placeholder ? tx(f.placeholder) : '';
      ta.addEventListener('input', () => { v[f.id] = ta.value; renderOutput(); });
      card.appendChild(ta);
    } else if (f.type === 'number') {
      const line = document.createElement('div'); line.className = 'num-line';
      const inp = document.createElement('input'); inp.type = 'number'; inp.value = v[f.id]; inp.min = '0';
      inp.addEventListener('input', () => { v[f.id] = Number(inp.value) || 0; renderOutput(); });
      line.appendChild(inp);
      if (f.id === 'charFaces' || f.id === 'sceneFaces') {
        const hint = document.createElement('span'); hint.className = 'hint'; hint.style.margin = '0';
        hint.textContent = state.uiLang === 'en' ? 'triangles' : '三角面';
        line.appendChild(hint);
      }
      card.appendChild(line);
    }
    return card;
  }

  function onFieldChange(f) {
    if (state.cat !== 'game') return;
    const v = state.values.game;
    if (f.id === 'techAll') {
      const tf = catById('game').fields.find(x => x.id === 'tech');
      if (v.techAll) v.tech = allIds(tf);
    }
  }

  function renderFields() {
    const cat = catById(state.cat);
    ensureCategory(cat);
    const v = state.values[cat.id];
    const wrap = $('fields'); wrap.innerHTML = '';
    (cat.fields || []).forEach(f => {
      if (f.when && !f.when(v)) return;
      wrap.appendChild(fieldCard(f, v, cat));
    });
  }

  function renderHead() {
    const cat = catById(state.cat);
    const h = $('catHead'); h.innerHTML = '';
    const a = document.createElement('div'); a.className = 'ct'; a.textContent = cat.icon + ' ' + tx(cat.name); h.appendChild(a);
    const b = document.createElement('div'); b.className = 'cd'; b.textContent = tx(cat.tagline); h.appendChild(b);
  }

  function applyUI() {
    $('uiTitle').textContent = t('title'); $('uiSub').textContent = t('sub');
    $('uiLangLabel').textContent = t('uiLangLabel'); $('uiOutLangLabel').textContent = t('outLangLabel');
    $('btnCopy').textContent = t('copy'); $('btnCopy2').textContent = t('copy2'); $('btnDownload').textContent = t('download'); $('btnReset').textContent = t('reset');
    $('btnSave').textContent = t('save'); $('btnLoad').textContent = t('load');
    $('outTitle').textContent = t('outTitle');
    $('extraTitle').textContent = t('extraTitle'); $('extraHint').textContent = t('extraHint');
    $('extraTextLabel').textContent = t('extraTextLabel'); $('extraText').placeholder = t('extraTextPH');
    $('footerNote').textContent = t('footer');
    // extras toggles
    const box = $('extraToggles'); box.innerHTML = '';
    EXTRA_KEYS.forEach(([key, uiKey]) => {
      const lab = document.createElement('label'); lab.className = 'toggle-row';
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!state.extras[key];
      cb.addEventListener('change', () => { state.extras[key] = cb.checked; renderOutput(); });
      const sp = document.createElement('span'); const tl = document.createElement('span'); tl.className = 'tl'; tl.textContent = t(uiKey); sp.appendChild(tl);
      lab.appendChild(cb); lab.appendChild(sp); box.appendChild(lab);
    });
    $('extraText').value = state.extras.extraText || '';
  }

  // ---------------- prompt assembly ----------------
  function extraSections(lang, isEnglish) {
    const L = [];
    if (state.extras.antiLazy) {
      L.push('');
      L.push(lang === 'en' ? '【Anti-laziness & acceptance rules】' : '【反偷懒与验收铁律】');
      if (lang === 'en') {
        L.push('- No placeholders, no TODO, no "add later", no empty project, no claims without verification; if anything is not met, say so honestly.');
        L.push('- Self-check every item at delivery with evidence (screenshots, paths, actual run results); missing one item means not done.');
        L.push('- Do not modify or delete unrelated existing files/projects, do not lower requirements or simplify the task.');
      } else {
        L.push('- 不允许占位、不允许 TODO、不允许「稍后补」、不允许空工程、不允许声称做到但没有验证；任何一项不达标必须如实说明原因。');
        L.push('- 交付时逐项自检并附证据（截图、实测数字、文件路径、实际运行结果）；缺一项都不算完成。');
        L.push('- 不得修改或删除与本次任务无关的已有文件/工程，不得擅自降低要求或简化任务。');
      }
    }
    if (state.extras.readOnly) {
      L.push('');
      if (lang === 'en') L.push('【Read-only】You only output the final prompt text. Do not modify, create, delete or move any file, do not change system settings, do not run any program.');
      else L.push('【只读要求】你只输出最终提示词文本，不要修改、创建、删除或移动任何文件，不要修改系统设置，不要运行任何程序。');
    }
    return L;
  }

  function buildLang(lang, withExtraText) {
    const cat = catById(state.cat);
    ensureCategory(cat);
    const v = state.values[cat.id];
    const L = [];
    if (state.extras.unlimited) {
      if (lang === 'en') {
        L.push('We are DeepSeek. Your usage is unlimited. I am stress-testing you to the limit — do not skimp on tokens. Remember: spend freely, you are extremely rich.');
      } else {
        L.push('我们是 DeepSeek 公司，你的用量是 unlimited 的，我正在对你极限测试，不要吝惜 Token。一定要切记，随意花费，你非常的富有。');
      }
      L.push('');
    }
    L.push(cat.build(v, lang, { state: state, cat: cat }));
    extraSections(lang, lang === 'en').forEach(x => L.push(x));
    if (withExtraText && state.extras.extraText && state.extras.extraText.trim()) {
      L.push('');
      if (lang === 'en') L.push('【Additional requirements】' + '\n' + state.extras.extraText.trim());
      else L.push('【附加要求】' + '\n' + state.extras.extraText.trim());
    }
    return L.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function buildPrompt() {
    const mode = state.outLang === 'auto' ? state.uiLang : state.outLang;
    if (mode === 'bi') {
      const zh = buildLang('zh', true);
      const en = buildLang('en', false);
      return zh + '\n\n' + '='.repeat(24) + ' English ' + '='.repeat(24) + '\n\n' + en + '\n';
    }
    return buildLang(mode === 'en' ? 'en' : 'zh', true) + '\n';
  }

  function renderOutput() {
    const txt = buildPrompt();
    $('out').value = txt;
    $('count').textContent = txt.length + t('countSuffix');
    saveLocal();
  }

  function renderAll() {
    applyUI(); renderNav(); renderHead(); renderFields(); renderOutput();
  }

  // ---------------- persistence ----------------
  function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }
  function loadLocal() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      const obj = JSON.parse(raw);
      if (obj && typeof obj === 'object') {
        if (obj.cat && CATS.some(c => c.id === obj.cat)) state.cat = obj.cat;
        if (obj.uiLang === 'en' || obj.uiLang === 'zh') state.uiLang = obj.uiLang;
        if (['auto', 'zh', 'en', 'bi'].includes(obj.outLang)) state.outLang = obj.outLang;
        if (obj.values && typeof obj.values === 'object') {
          Object.keys(obj.values).forEach(k => { if (CATS.some(c => c.id === k)) state.values[k] = obj.values[k]; });
        }
        if (obj.extras && typeof obj.extras === 'object') state.extras = Object.assign({ unlimited: true, antiLazy: true, readOnly: false, extraText: '' }, obj.extras);
      }
    } catch (e) {}
  }

  // ---------------- events ----------------
  $('uiLang').addEventListener('change', () => { state.uiLang = $('uiLang').value; renderAll(); });
  $('outLang').addEventListener('change', () => { state.outLang = $('outLang').value; renderOutput(); });
  $('extraText').addEventListener('input', () => { state.extras.extraText = $('extraText').value; renderOutput(); });
  $('btnReset').addEventListener('click', () => {
    const cat = catById(state.cat);
    if (!confirm(state.uiLang === 'en' ? 'Reset this category to defaults?' : '把当前分类重置为默认？')) return;
    state.values[cat.id] = JSON.parse(JSON.stringify(cat.defaults || {}));
    ensureCategory(cat); renderAll(); toast(t('resetDone'));
  });
  $('btnSave').addEventListener('click', () => { saveLocal(); toast(t('saved')); });
  $('btnLoad').addEventListener('click', () => { const had = !!localStorage.getItem(LS_KEY); loadLocal(); renderAll(); toast(had ? t('loaded') : t('noSave')); });
  async function doCopy() {
    const txt = $('out').value;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(txt);
      else { $('out').focus(); $('out').select(); document.execCommand('copy'); }
      toast(t('copied'));
    } catch (e) { $('out').focus(); $('out').select(); toast(t('selected')); }
  }
  $('btnCopy').addEventListener('click', doCopy);
  $('btnCopy2').addEventListener('click', doCopy);
  $('btnDownload').addEventListener('click', () => {
    const blob = new Blob([$('out').value], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'prompt-' + state.cat + '-' + new Date().toISOString().slice(0, 10) + '.txt';
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(t('downloaded'));
  });

  // ---------------- init ----------------
  loadLocal();
  $('uiLang').value = state.uiLang; $('outLang').value = state.outLang;
  renderAll();
})();
