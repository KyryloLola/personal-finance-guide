// "Where to start": two paths for a new person, step by step, with simplified pictures of each screen.
// Menu words come from UI in src/02_menu.gs, the steps from the Getting started tab. Shares only, never amounts.
(function () {
const $ = id => document.getElementById(id);
const hit = x => `<span class="fr-hit">${x}</span>`;
const row = (a, b) => `<div class="fr-row"><span>${a}</span>${b}</div>`;
const menu = (m, a) => `<b>${m}</b><div class="fr-menu">${a.map((x, i) => `<div${i === a.length - 1 ? ' class="on"' : ''}>${x}</div>`).join('')}</div>`;
const D = {
  uk: {
    k: 'ПЕРШИЙ ЗАПУСК', h: 'З чого почати',
    lead: 'Почни з прикладу: банк для цього не потрібен. Сподобається — підключиш свою картку. Потрібні комп’ютер і Google-акаунт.',
    cap: 'Що ти побачиш (спрощений малюнок)', back: '← Назад', next: 'Далі →', toBank: 'Підключити Monobank →', done: 'Що можна змінити →', copy: 'Створити мою копію →',
    paths: [
      ['Спробувати на прикладі', 'Кілька хвилин, без банку', [
        ['Скопіюй таблицю', `<h3>Копіювати документ</h3><p>Google запитає, чи створити копію файлу.</p>${hit('Створити копію')}`, 'Google створить твою особисту копію. Оригінал не зміниться.', 1],
        ['Подивись «Home» — головну', `<h3>My finances</h3>${row('Spent this month', '<b>53%</b>')}${row('Housing', '<b>50%</b>')}${row('Groceries', '<b>15%</b>')}<p><small>Приклад із вигаданими даними</small></p>`, 'Копія відкриється англійською. Українською вона стане, коли підключиш банк, або одразу: меню «💰 Фінанси» → «Застосувати мову» (Google попросить дозвіл, як у шляху з банком).'],
        ['Зміни категорію в «Transactions»', `<h3>Transactions</h3>${row('Сільпо', hit('Groceries ▾'))}${row('Нова пошта', '<span>Online shopping</span>')}`, 'Вибери іншу категорію зі списку й подивись, як зміниться «Home». Решту вкладок можна поки не чіпати.']]],
      ['Підключити Monobank', 'Кілька хвилин, історія завантажиться у фоні', [
        ['Скопіюй таблицю', `<h3>Копіювати документ</h3><p>Google запитає, чи створити копію файлу.</p>${hit('Створити копію')}`, 'Якщо копія вже є, переходь до наступного кроку.', 1],
        ['Візьми токен', `<h3>api.monobank.ua</h3><p>1. Відскануй QR-код у застосунку Monobank.</p><p>2. Натисни ${hit('Активувати')}</p><p>3. Скопіюй токен.</p>`, 'Нікому не показуй токен. Гроші ним не переказати, але він показує твої рахунки й виписки.'],
        ['Відкрий меню у своїй копії', menu('💰 Фінанси', ['Оновити зараз', 'Налаштування', 'Підключити Monobank']), 'Меню з’являється за кілька секунд після відкриття таблиці. У застосунку на телефоні його немає, тому потрібен комп’ютер.'],
        ['Дай дозвіл у вікні Google', `<h3>Застосунок не перевірено</h3><p><small>Google показує це для особистих скриптів, які не проходили його перевірку.</small></p><p>1. ${hit('Додатково')}</p><p>2. ${hit('Перейти до Personal Finance')}</p><p>3. ${hit('Дозволити')}</p>`, 'Дозвіл отримує скрипт у твоїй власній копії. Його код можна прочитати: «Розширення» → «Apps Script». Погоджуйся лише для копії, зробленої з цієї сторінки.'],
        ['Встав токен', `<h3>Підключення Monobank</h3><p>Вставте токен з api.monobank.ua</p>${hit('Токен → OK')}`, 'Якщо вікно для токена не з’явилось, ще раз натисни «Підключити Monobank». Приклад зникне, а історія завантажиться у фоні за кілька годин.']]]],
    safe: [['Гроші в безпеці', 'Токен дає лише перегляд рахунків і виписок. Переказати ним гроші неможливо.'],
      ['Дані лише твої', 'Копія лежить у твоєму Google Диску. Автор шаблону її не бачить.'],
      ['Можна зупинити', 'Меню «💰 Фінанси» → «Вимкнути автооновлення» видаляє токен. Копію можна стерти будь-коли.']]
  },
  en: {
    k: 'FIRST RUN', h: 'Where to start',
    lead: 'Start with the sample: no bank needed. If you like it, connect your own card. You need a computer and a Google account.',
    cap: 'What you will see (a simplified picture)', back: '← Back', next: 'Next →', toBank: 'Connect Monobank →', done: 'What you can change →', copy: 'Make my copy →',
    paths: [
      ['Try the sample', 'A few minutes, no bank', [
        ['Copy the spreadsheet', `<h3>Copy document</h3><p>Google asks whether to make a copy of the file.</p>${hit('Make a copy')}`, 'Google creates your own copy. The original does not change.', 1],
        ['Look at Home', `<h3>My finances</h3>${row('Spent this month', '<b>53%</b>')}${row('Housing', '<b>50%</b>')}${row('Groceries', '<b>15%</b>')}<p><small>A sample with made-up data</small></p>`, 'The whole month is here. Change only the yellow cells: the month and the account.'],
        ['Change a category in Transactions', `<h3>Transactions</h3>${row('Silpo', hit('Groceries ▾'))}${row('Nova Poshta', '<span>Online shopping</span>')}`, 'Pick another category from the list and see how Home changes. The other tabs can wait.']]],
      ['Connect Monobank', 'A few minutes, history loads in the background', [
        ['Copy the spreadsheet', `<h3>Copy document</h3><p>Google asks whether to make a copy of the file.</p>${hit('Make a copy')}`, 'Already have a copy? Go to the next step.', 1],
        ['Get a token', `<h3>api.monobank.ua</h3><p>1. Scan the QR code in the Monobank app.</p><p>2. Press ${hit('Activate')}</p><p>3. Copy the token.</p>`, 'Never show the token to anyone. It cannot move money, but it shows your accounts and statements.'],
        ['Open the menu in your copy', menu('💰 Finance', ['Sync now', 'Settings', 'Connect Monobank']), 'The menu appears a few seconds after the spreadsheet opens. The phone app does not have it, so use a computer.'],
        ['Allow access in the Google window', `<h3>The app is not verified</h3><p><small>Google shows this for personal scripts that did not go through its review.</small></p><p>1. ${hit('Advanced')}</p><p>2. ${hit('Go to Personal Finance')}</p><p>3. ${hit('Allow')}</p>`, 'The access goes to the script in your own copy. You can read its code: Extensions → Apps Script. Agree only for a copy you made from this page.'],
        ['Paste the token', `<h3>Connect Monobank</h3><p>Paste the token from api.monobank.ua</p>${hit('Token → OK')}`, 'If the token window did not open, press “Connect Monobank” again. The sample disappears and the history loads in the background within a few hours.']]]],
    safe: [['Your money is safe', 'The token only allows viewing accounts and statements. It cannot move money.'],
      ['The data is yours', 'The copy lives in your Google Drive. The author of the template cannot see it.'],
      ['You can stop', 'Menu “💰 Finance” → “Turn off auto-sync” removes the token. You can delete the copy at any time.']]
  }
};
let t = D.uk, p = 0, s = 0;
function draw() {
  const L = t.paths[p][2], last = s === L.length - 1;
  $('fr-paths').innerHTML = t.paths.map((x, i) => `<button type="button" class="fr-path" aria-pressed="${i === p}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('');
  $('fr-steps').innerHTML = L.map((x, i) => `<li class="${i < s ? 'done' : ''}"><button type="button"${i === s ? ' aria-current="step"' : ''}><span class="fr-n">${i < s ? '✓' : i + 1}</span>${x[0]}</button></li>`).join('');
  $('fr-screen').innerHTML = L[s][1];
  $('fr-why').textContent = L[s][2];
  $('fr-copy').hidden = !L[s][3];
  $('fr-back').disabled = s === 0;
  $('fr-next').textContent = !last ? t.next : p === 0 ? t.toBank : t.done;
}
const at = (box, e) => { const b = e.target.closest('button'); return b ? [...$(box).querySelectorAll('button')].indexOf(b) : -1; };
$('fr-paths').addEventListener('click', e => { const i = at('fr-paths', e); if (i >= 0) { p = i; s = 0; draw(); $('fr-paths').children[i].focus(); } });
$('fr-steps').addEventListener('click', e => { const i = at('fr-steps', e); if (i >= 0) { s = i; draw(); $('fr-steps').querySelectorAll('button')[i].focus(); } });
$('fr-back').addEventListener('click', () => { if (s > 0) { s--; draw(); } });
$('fr-next').addEventListener('click', () => {
  if (s < t.paths[p][2].length - 1) s++;
  else if (p === 0) { p = 1; s = 1; } // the copy is already made
  else { $('tune').scrollIntoView(); return; }
  draw();
});
$('fr-copy').addEventListener('click', () => $('btn-copy-sheet').click()); // the same link as the button at the top
window.renderFirstRun = lang => {
  t = D[lang];
  $('sk-setup').textContent = t.k; $('st-setup').textContent = t.h; $('sp-setup').textContent = t.lead;
  $('fr-cap').textContent = t.cap; $('fr-back').textContent = t.back; $('fr-copy').textContent = t.copy;
  $('fr-safe').innerHTML = t.safe.map(([h, x]) => `<div class="sd-card"><h3>${h}</h3><p>${x}</p></div>`).join('');
  draw();
};
})();
