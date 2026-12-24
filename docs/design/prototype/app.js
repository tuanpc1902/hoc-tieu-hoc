// Prototype only: sample data, nothing is saved.
const params = new URLSearchParams(location.search);
const grade = params.get('g') === '3' ? 3 : params.get('g') === '1' ? 1 : Number(sessionStorage.getItem('grade') || 1);
sessionStorage.setItem('grade', grade);
document.body.classList.add('g' + grade);
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const kid = grade === 1 ? 'Minh' : 'An';

$$('[data-who]').forEach((a) => { a.textContent = kid[0]; a.classList.toggle('alt', grade === 3); a.setAttribute('aria-label', 'Đổi hồ sơ, đang là ' + kid); });
$$('[data-only]').forEach((e) => { e.hidden = Number(e.dataset.only) !== grade; });
$$('a[data-g]').forEach((a) => { const u = new URL(a.getAttribute('href'), location.href); u.searchParams.set('g', grade); a.href = u.href; });
if ($('[data-hello]')) {
  $('[data-hello]').textContent = `Chào ${kid}!`;
  if (grade === 3) $('[data-resume] span').innerHTML = '<b>Học tiếp</b><br>Toán, bài toán hai bước';
  $('[data-resume]').href = 'math.html?g=' + grade;
}

const ICON_LOCK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8 11V8a4 4 0 018 0v3"/></svg>';
const ICON_HINT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8 14a6 6 0 118 0l-1 1H9z"/></svg>';
const ICON_POINT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

function speak(text, lang) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'en' ? 'en-US' : 'vi-VN';
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

const orange = '<svg viewBox="0 0 48 48" role="img" aria-label="quả cam"><circle cx="24" cy="27" r="18" fill="#ff9d2e" stroke="#262459" stroke-width="2"/><path d="M24 9c4-8 12-6 13-4-3 6-9 6-13 4z" fill="#1c6e36"/></svg>';
const toy = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="14" width="32" height="28" rx="6" fill="#7fb5ee" stroke="#262459" stroke-width="2"/><circle cx="18" cy="26" r="3" fill="#262459"/><circle cx="30" cy="26" r="3" fill="#262459"/><path d="M24 14V6M18 34h12" stroke="#262459" stroke-width="3"/></svg>';

const exercises = {
  math: {
    1: { type: 'choice', prompt: 'Có mấy quả cam?', stimulus: `<div class="objects">${orange.repeat(5)}</div>`, options: ['4', '5', '6'], answer: 1, hint: 'Chạm từng quả và đếm nhé.' },
    3: { type: 'fill', prompt: 'Có 4 hộp, mỗi hộp 6 bút. Lan tặng bạn 5 bút. Lan còn lại bao nhiêu bút?', steps: [['Có tất cả', 'bút.', '24'], ['Còn lại', 'bút.', '19']], hint: 'Tìm tổng số bút trước, rồi mới trừ.' },
  },
  vietnamese: {
    1: { type: 'slots', prompt: 'Ghép thành tiếng “ban”.', items: ['d', 'an', 'b'], slots: ['Âm đầu', 'Vần'], answer: ['b', 'an'], hint: 'Âm đầu đứng trước, vần đứng sau.' },
    3: { type: 'choice', prompt: 'Chi tiết nào cho thấy Lan muốn trả lại ví?', stimulus: '<div class="passage"><p>Trên đường đến lớp, Lan thấy một chiếc ví nhỏ nằm cạnh gốc cây.</p><p>Lan mang ví đến gặp cô giáo và nhờ cô tìm người đánh rơi.</p></div>', options: ['Lan thấy chiếc ví cạnh gốc cây.', 'Lan nhờ cô giáo tìm người đánh rơi.', 'Lan đang trên đường đến lớp.'], answer: 1, hint: 'Đọc lại câu thứ hai: Lan làm gì với chiếc ví?' },
  },
  english: {
    1: { type: 'choice', lang: 'en', prompt: 'Listen and choose.', heard: 'three', options: [toy.repeat(2), toy.repeat(3), toy.repeat(4)], labels: ['Nhóm thứ nhất', 'Nhóm thứ hai', 'Nhóm thứ ba'], answer: 1, hint: 'Count the toys: one, two, three.' },
    3: { type: 'choice', lang: 'en', prompt: 'Listen. How old is the girl?', heard: "How old are you? I'm eight.", options: ['6', '8', '18'], answer: 1, hint: 'Listen again for the number after “I’m”.' },
  },
};

const name = document.body.dataset.exercise;
if (name) runExercise(exercises[name][grade]);

function runExercise(x) {
  const stage = $('[data-stage]'), fb = $('[data-feedback]'), check = $('[data-check]'), next = $('[data-next]');
  const total = grade === 1 ? 5 : 8;
  let tries = 0, picked = null, held = null, placed = [];
  const say = (text, cls, icon = '') => { fb.innerHTML = icon; fb.append(' ' + text); fb.dataset.kind = icon === ICON_HINT ? 'hint' : ''; fb.className = 'feedback ' + cls; };
  const lang = x.lang || 'vi';

  $('.dots').innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i < 2 ? 'on' : ''}"></i>`).join('');
  $('[data-count]').textContent = `Câu 2 / ${total}`;
  $('[data-prompt]').textContent = x.prompt;
  $('[data-prompt]').lang = lang;
  $('[data-speak]').onclick = () => speak(x.heard ? `${x.prompt} ${x.heard}` : x.prompt, lang);

  if (x.type === 'choice') {
    stage.innerHTML = (x.stimulus || '') +
      (x.heard ? `<button class="btn" data-hear><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 9q2 3 0 6M19 6q4 6 0 12"/></svg> Nghe</button> <button class="btn" data-text>Không nghe được</button><p data-transcript lang="en" hidden>${x.heard}</p>` : '') +
      `<div class="choices">${x.options.map((o, i) => `<button class="tile ${o.length > 12 && !o.startsWith('<') ? 'long' : ''}" aria-pressed="false" ${x.labels ? `aria-label="${x.labels[i]}"` : ''}>${o}</button>`).join('')}</div>`;
    if (x.heard) {
      $('[data-hear]').onclick = () => speak(x.heard, 'en');
      $('[data-text]').onclick = () => { $('[data-transcript]').hidden = false; };
    }
    $$('.choices .tile').forEach((b, i) => { b.onclick = () => {
      picked = i;
      $$('.choices .tile').forEach((t) => { t.setAttribute('aria-pressed', t === b); t.classList.remove('no'); });
      if (grade === 1) grade_();
    }; });
    check.hidden = grade === 1;
  }

  if (x.type === 'slots') {
    placed = x.slots.map(() => null);
    const draw = () => {
      stage.innerHTML = `<div class="tray">${x.items.filter((t) => !placed.includes(t)).map((t) => `<button class="tile" draggable="true" aria-pressed="${held === t}">${t}</button>`).join('')}</div>
        <div class="tray">${x.slots.map((s, i) => `<button class="slot" data-i="${i}"><small>${s}</small>${placed[i] || '…'}</button>`).join('')}</div>`;
      stage.querySelectorAll('.tile').forEach((b) => {
        b.onclick = () => { held = b.textContent; draw(); };
        b.ondragstart = (e) => { held = b.textContent; e.dataTransfer.setData('text', held); };
      });
      stage.querySelectorAll('.slot').forEach((s) => {
        const put = () => { const i = s.dataset.i; placed[i] = held; held = null; draw(); };
        s.onclick = put;
        s.ondragover = (e) => e.preventDefault();
        s.ondrop = (e) => { e.preventDefault(); put(); };
      });
    };
    draw();
  }

  if (x.type === 'fill') {
    stage.innerHTML = `<div class="steps">${x.steps.map(([a, b], i) => `<label>${a} <input inputmode="numeric" aria-label="${a} bao nhiêu ${b}" data-i="${i}"> ${b}</label>`).join('')}</div>`;
  }

  check.onclick = grade_;

  function grade_() {
    let ok;
    if (x.type === 'choice') {
      if (picked === null) return say('Con chọn một đáp án nhé.', 'tip');
      ok = picked === x.answer;
    } else if (x.type === 'slots') {
      if (placed.includes(null)) return say('Con đặt thẻ vào cả hai ô nhé.', 'tip');
      ok = x.answer.every((a, i) => a === placed[i]);
    } else {
      const inputs = $$('.steps input');
      if (inputs.some((e) => !e.value.trim())) return say('Con điền đủ các ô nhé.', 'tip');
      inputs.forEach((e, i) => { e.className = e.value.trim() === x.steps[i][2] ? 'ok' : 'no'; });
      ok = inputs.every((e) => e.className === 'ok');
    }
    const tile = x.type === 'choice' ? $$('.choices .tile')[picked] : null;
    if (ok) {
      tile?.classList.add('ok');
      say('✓ Đúng rồi!', 'ok');
      $$('[data-stage] button, [data-stage] input').forEach((e) => { if (!e.matches('[data-hear],[data-text]')) e.disabled = true; });
      check.hidden = true; next.hidden = false; next.focus();
      return;
    }
    tries += 1;
    tile?.classList.add('no');
    if (x.type === 'slots') {
      placed = placed.map((p, i) => (p === x.answer[i] ? p : null));
      stage.querySelectorAll('.slot').forEach((s, i) => { if (!placed[i]) s.lastChild.textContent = '…'; });
    }
    if (tries === 1) say('↻ Con thử lại nhé.', 'no');
    else if (tries === 2) say(x.hint, 'tip', ICON_HINT);
    else {
      const model = x.type === 'choice' ? `chọn đáp án được viền nét đứt` : x.type === 'slots' ? `đặt “${x.answer.join('” rồi “')}”` : `điền ${x.steps.map((s) => s[2]).join(' rồi ')}`;
      say(`Mình cùng làm: ${model}.`, 'tip', ICON_POINT);
      if (x.type === 'choice') $$('.choices .tile')[x.answer].classList.add('model');
    }
  }
}

if ($('[data-path]')) {
  const s = ['math', 'vietnamese', 'english'].includes(params.get('s')) ? params.get('s') : 'math';
  const info = {
    math: ['Toán', 'Số và phép tính', grade === 1 ? ['Đếm đến 5', 'Đếm đến 10', 'So sánh số', 'Thêm và bớt'] : ['Số đến 100 000', 'Nhân và chia', 'Bài toán hai bước', 'Một phần mấy']],
    vietnamese: ['Tiếng Việt', grade === 1 ? 'Âm và vần' : 'Đọc hiểu', grade === 1 ? ['Chữ a, ă, â', 'Chữ b, c', 'Ghép vần an', 'Dấu thanh'] : ['Truyện ngắn', 'Nhân vật', 'Ý chính', 'Bảng thông tin']],
    english: ['Tiếng Anh', grade === 1 ? 'Em và thế giới quanh em' : 'Em và bạn bè', grade === 1 ? ['Colours', 'Numbers', 'Toys', 'Pets'] : ['Hello', 'My age', 'Hobbies', 'My friend']],
  }[s];
  $('[data-subject]').textContent = info[0];
  $('[data-topic]').textContent = info[1];
  const states = [['done', '★', 'đã xong'], ['now', '2', 'đang học'], ['locked', ICON_LOCK, 'chưa mở'], ['locked', ICON_LOCK, 'chưa mở']];
  $('[data-path]').innerHTML = info[2].map((t, i) => {
    const [cls, mark, label] = states[i];
    return `<li><button class="btn ${cls}" aria-label="${t}, ${label}">${mark}</button><span><b>${t}</b><br><small>${label}</small></span></li>`;
  }).join('');
  $$('.path button').forEach((b) => { b.onclick = () => {
    if (b.classList.contains('locked')) { const m = `Học bài “${info[2][1]}” trước đã nhé.`; $('[data-say]').textContent = m; speak(m, 'vi'); }
    else location.href = `${s}.html?g=${grade}`;
  }; });
}

if ($('[data-pin]')) {
  const data = [
    { name: 'Minh', stats: [['6', 'bài đã xong'], ['64 phút', 'thời gian học'], ['3 ngày', 'có học']], bars: [['Toán', 3, 6], ['Tiếng Việt', 2, 6], ['Tiếng Anh', 1, 6]], review: ['Toán: so sánh số (2 câu cần làm mẫu)', 'Tiếng Việt: dấu thanh (1 câu)'] },
    { name: 'An', stats: [['9 bài', 'đã xong'], ['95 phút', 'thời gian học'], ['4 ngày', 'có học']], bars: [['Toán', 4, 6], ['Tiếng Việt', 3, 6], ['Tiếng Anh', 2, 6]], review: ['Toán: bài toán hai bước (3 câu cần làm mẫu)'] },
  ];
  const show = (i) => {
    const d = data[i];
    $$('[data-child]').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    $('[data-title]').textContent = 'Tiến độ của ' + d.name;
    $('[data-stats]').innerHTML = d.stats.map(([v, l]) => `<p><b>${v}</b>${l}</p>`).join('');
    $('[data-bars]').innerHTML = d.bars.map(([n, v, m]) => `<p class="bar"><span>${n}</span><progress value="${v}" max="${m}" aria-label="${n}"></progress><span>${v}/${m}</span></p>`).join('');
    $('[data-review]').innerHTML = d.review.map((r) => `<li>${r}</li>`).join('');
    $('[data-saved]').textContent = '';
  };
  $('[data-pin]').onsubmit = (e) => {
    e.preventDefault();
    if ($('#pin').value !== '1234') { $('[data-pinerr]').textContent = 'PIN chưa đúng. Nhập lại 4 số.'; return; }
    $('[data-gate]').hidden = true; $('[data-dash]').hidden = false; show(0);
  };
  $$('[data-child]').forEach((b) => { b.onclick = () => show(Number(b.dataset.child)); });
  $('[data-save]').onclick = () => { $('[data-saved]').textContent = `Đã lưu ${$('#min').value} phút mỗi ngày (bản mẫu).`; };
  $('[data-extra]').onclick = () => { $('[data-saved]').textContent = 'Đã cho thêm 10 phút hôm nay (bản mẫu).'; };
}
