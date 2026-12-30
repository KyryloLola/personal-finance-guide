// "What you can change yourself": interactive examples of the settings that need no script access.
// Theme colors come from THEMES_ / PRESETS_ in src/15_style.gs. Results show shares only, never amounts.
(function () {
const TH = [["Класична",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#1c3359","band":"#eef1f6","input":"#fff2cc","link":"#1155cc","green":"#1e7b34","warn":"#9e5600","line":"#e3e6eb","page":"#e9edf3","muted":"#9aa6b8","s":["#1c3359","#1f8a9e","#e8833a","#7b5ea7","#3a9a52"]},{"bg":"#1e2230","ink":"#dde1ea","grey":"#989fae","navy":"#e6e9ef","band":"#2a2f40","input":"#3a3f52","link":"#7aa7ff","green":"#6fcf7f","warn":"#ffb066","line":"#2f3547","page":"#171a24","muted":"#5c6377","s":["#6c9eff","#3fc1c9","#ff9f5a","#b48ef0","#6fcf7f"]}],
["Спокійна",{"bg":"#ffffff","ink":"#1a1c1e","grey":"#4a5055","navy":"#24404f","band":"#f1f4f2","input":"#fbf3dd","link":"#1d5f86","green":"#3b6b49","warn":"#965c12","line":"#e3e8e6","page":"#e8ecea","muted":"#b8bec4","s":["#5b8e7d","#8fb8de","#e9b872","#c97b84","#9d8ec7"]},{"bg":"#262f2d","ink":"#eef3f1","grey":"#aab7b3","navy":"#f2f7f5","band":"#303a38","input":"#3a4644","link":"#a9d3f0","green":"#a9dbb0","warn":"#f3d09c","line":"#36413f","page":"#1d2523","muted":"#5d6866","s":["#7fb8a4","#a9cdea","#f0c98e","#e09aa3","#b6a8e0"]}],
["Контрастна",{"bg":"#ffffff","ink":"#000000","grey":"#444444","navy":"#000000","band":"#e8e8e8","input":"#ffe500","link":"#0047ab","green":"#007a1f","warn":"#a15000","line":"#bdbdbd","page":"#d9d9d9","muted":"#8c8c8c","s":["#0047ab","#e60000","#008a00","#ff8c00","#7a00cc"]},{"bg":"#000000","ink":"#ffffff","grey":"#b3b3b3","navy":"#ffffff","band":"#1f1f1f","input":"#4d4400","link":"#4da3ff","green":"#33d633","warn":"#ffa31a","line":"#3d3d3d","page":"#1a1a1a","muted":"#6b6b6b","s":["#4da3ff","#ff4d4d","#33d633","#ffa31a","#c266ff"]}],
["Редактор",{"bg":"#ffffff","ink":"#383a42","grey":"#696c77","navy":"#383a42","band":"#f0f1f4","input":"#fff4d6","link":"#3360c2","green":"#387137","warn":"#875c01","line":"#e5e5e6","page":"#e6e8ec","muted":"#a0a1a7","s":["#4078f2","#50a14f","#e5813b","#a626a4","#0184bc"]},{"bg":"#21252b","ink":"#d7dae0","grey":"#979da8","navy":"#e6e9ef","band":"#2c313a","input":"#3e4451","link":"#61afef","green":"#98c379","warn":"#e5c07b","line":"#333842","page":"#1a1d22","muted":"#4b5263","s":["#61afef","#98c379","#e5c07b","#c678dd","#56b6c2"]}],
["Океан",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#0d4163","band":"#ecf1f4","input":"#d6f3f9","link":"#00738a","green":"#1e7b34","warn":"#9e5600","line":"#cfdbe3","page":"#e0e8ed","muted":"#87a6ba","s":["#0f4c75","#3a86ff","#00b4d8","#2569ba","#7fb0ff"]},{"bg":"#121a20","ink":"#dde1ea","grey":"#8d94a5","navy":"#dbe4ea","band":"#11222e","input":"#0d3f49","link":"#59cee6","green":"#6fcf7f","warn":"#ffb066","line":"#112634","page":"#02080c","muted":"#103248","s":["#57829e","#75aaff","#4dcbe4","#2569ba","#a6c9ff"]}],
["М’ята",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#175b51","band":"#edf3f2","input":"#def6f3","link":"#1a6e66","green":"#1e7b34","warn":"#9e5600","line":"#d1e1df","page":"#e1ecea","muted":"#8db5af","s":["#1b6b5f","#ff9f1c","#2ec4b6","#8d853e","#ffc16b"]},{"bg":"#131e1d","ink":"#dde1ea","grey":"#8d94a5","navy":"#dde9e7","band":"#152b28","input":"#1a4440","link":"#77d9d0","green":"#6fcf7f","warn":"#ffb066","line":"#15302c","page":"#030b0a","muted":"#17433c","s":["#5f978f","#ffbc60","#6dd6cc","#8d853e","#ffd499"]}],
["Захід сонця",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#5a255f","band":"#f3eef4","input":"#fdece5","link":"#9a583b","green":"#1e7b34","warn":"#9e5600","line":"#e1d5e2","page":"#ece4ec","muted":"#b596b8","s":["#6a2c70","#b83b5e","#f08a5d","#913467","#d18096"]},{"bg":"#1e161f","ink":"#dde1ea","grey":"#8d94a5","navy":"#e9dfea","band":"#2b192c","input":"#503427","link":"#f5b396","green":"#6fcf7f","warn":"#ffb066","line":"#301b32","page":"#0b040b","muted":"#422046","s":["#976b9b","#cd768e","#f5ad8e","#913467","#dfa7b7"]}],
["Лаванда",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#403661","band":"#f1f0f4","input":"#edeaf5","link":"#726498","green":"#1e7b34","warn":"#9e5600","line":"#dbd9e3","page":"#e8e6ed","muted":"#a59fb9","s":["#4b3f72","#f2a541","#8e7dbe","#9f725a","#f7c584"]},{"bg":"#1a181f","ink":"#dde1ea","grey":"#8d94a5","navy":"#e4e2ea","band":"#221f2d","input":"#353042","link":"#b6abd5","green":"#6fcf7f","warn":"#ffb066","line":"#252133","page":"#08060b","muted":"#312b47","s":["#81799c","#f6c07a","#b0a4d2","#9f725a","#f9d7aa"]}],
["Графіт",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#252638","band":"#eeeef0","input":"#fcdce0","link":"#bf1c30","green":"#1e7b34","warn":"#9e5600","line":"#d5d5d9","page":"#e3e4e6","muted":"#9596a1","s":["#2b2d42","#8d99ae","#ef233c","#5c6378","#b5bdca"]},{"bg":"#161619","ink":"#dde1ea","grey":"#8d94a5","navy":"#dfe0e3","band":"#191a1f","input":"#50171e","link":"#f57080","green":"#6fcf7f","warn":"#ffb066","line":"#1b1b22","page":"#040507","muted":"#20212c","s":["#6b6c7b","#afb8c6","#f46577","#5c6378","#ccd1db"]}],
["Пісок",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#4e402f","band":"#f2f1ef","input":"#f8f0e9","link":"#88684a","green":"#1e7b34","warn":"#9e5600","line":"#dedbd7","page":"#eae8e5","muted":"#aea59b","s":["#5c4b37","#6b9080","#d4a373","#646e5c","#9fb7ac"]},{"bg":"#1c1a17","ink":"#dde1ea","grey":"#8d94a5","navy":"#e7e4e1","band":"#27221c","input":"#483b2d","link":"#e3c3a4","green":"#6fcf7f","warn":"#ffb066","line":"#2b251f","page":"#090806","muted":"#3b3126","s":["#8d8173","#97b1a6","#e1bf9d","#646e5c","#bccdc6"]}],
["Неон",{"bg":"#ffffff","ink":"#202124","grey":"#5f6368","navy":"#310a8b","band":"#efecf8","input":"#fedceb","link":"#c61e6a","green":"#1e7b34","warn":"#9e5600","line":"#d8ceed","page":"#e5dff3","muted":"#9d86d1","s":["#3a0ca3","#4cc9f0","#f72585","#436bca","#8bdcf5"]},{"bg":"#181126","ink":"#dde1ea","grey":"#8d94a5","navy":"#e1dbf1","band":"#1d103b","input":"#521732","link":"#fa71b0","green":"#6fcf7f","warn":"#ffb066","line":"#201043","page":"#060110","muted":"#280f62","s":["#7555bf","#82d9f5","#f966aa","#436bca","#aee7f8"]}]];
const S = { th: 0, md: 0, big: 0, lim: 0, late: 1, time: '08:00', gt: 0, gs: 60000, gh: 36000, gn: 1, ml: 40000, sp: 34000, pn: null, pa: 300, pd: 15, pp: 0 };
const D = {
  uk: {
    nav: 'Що змінити', k: 'НАЛАШТУВАННЯ БЕЗ КОДУ', h: 'Що можна змінити самому',
    lead: 'Усе робиться в самій таблиці: жовта клітинка — твоя, решта рахується сама. Спробуй тут: зміни жовте й подивись на результат. Цифри вигадані.',
    out: 'Що вийде', tabs: ['🎨 Кольори', '🔔 Сповіщення', '🎯 Цілі', '📊 Ліміт', '🧾 Платежі'],
    where: ['Вкладка «Налаштування», блок «Вигляд»', 'Вкладка «Налаштування», блок «Сповіщення на пошту»', 'Вкладка «Цілі», один рядок — одна ціль', 'Вкладка «Налаштування», блок «Бюджет»', 'Вкладка «Платежі», новий рядок'],
    heads: ['Вигляд', 'Як повідомляти', 'Відпустка', 'Бюджет', 'Новий платіж'],
    steps: [
      ['Вибери тему й режим зі списку.', 'Почекай близько хвилини: перефарбуються всі вкладки.', 'Свої кольори: тема «Свої» і три кольори нижче. Режим «За часом доби» вмикає темну о 20:00.'],
      ['«Одразу» — окремий лист.', '«У звіті» — рядок у щоденному листі.', '«Вимкнено» — без листів.'],
      ['Впиши назву й суму.', 'Вибери банку або рахунок: у таблиці залишок підтягнеться сам.', 'Найважливішу ціль постав зверху.'],
      ['Впиши, скільки плануєш витрачати за місяць.', 'Податки й перекази між своїми рахунками сюди не входять.', 'На 80 % і 100 % таблиця попередить.'],
      ['Або постав галочку «Регулярний платіж» біля покупки в «Транзакціях».', 'Оплату таблиця знайде сама за випискою.', 'Без суми це справа: познач «Зроблено», коли готово.']],
    theme: 'Колірна тема', mode: 'Світла чи темна', modes: ['Світла', 'Темна'], themes: TH.map(t => t[0]),
    home: 'Головна', cash: 'Готівка →', month: 'Місяць', monthV: 'Грудень 2026', spend: 'Витрати', cats: ['Продукти', 'Житло', 'Транспорт'], req: 'Обов’язкове', paid: '✓ Оплачено', net: 'Інтернет', soon: 'Скоро',
    ev: ['Велика витрата', 'Ліміт місяця 80 % і 100 %', 'Прострочений платіж'], evLine: ['Велика витрата · •••', 'Витрачено 80% місячного ліміту', 'Інтернет · прострочено'], how: ['Одразу', 'У звіті', 'Вимкнено'], time: 'Час щоденного звіту',
    now: 'Одразу', sbjNow: 'Фінанси: потрібна увага', sbjDay: 'Фінанси: звіт за день', btw: h => `Між ${h}:00 і ${h + 1}:00`, none: 'Листів про ці події не буде.', quiet: 'Якщо новин немає, щоденний лист не приходить. Сум та імен у листах про події немає.',
    todo: 'Що робити', types: ['Накопичити', 'Тримати не менше'], gsum: 'Сума цілі, грн', ghave: 'Є зараз (для прикладу)', tell: 'Як повідомляти', tells: ['Одразу', 'У звіті', 'Календар', 'Вимкнено'], state: 'Стан',
    st: { ok: 'Норма', near: 'Увага', low: 'Важливо', done: 'Досягнуто' }, tellR: ['Про зміну стану прийде окремий лист.', 'Зміна стану буде в щоденному листі.', 'З’явиться подія в календарі.', 'Без нагадувань.'],
    priv: 'У листах і календарі лише відсотки. Суми видно тільки в самій таблиці.',
    lim: 'Ліміт витрат на місяць, грн', spent: 'Уже витрачено (для прикладу)', limPct: p => `${p}% ліміту`, noLim: 'Ліміт не задано', limS: ['У межах ліміту', 'Витрачено 80% місячного ліміту', 'Ліміт перевищено'],
    name: 'Назва', sum: 'Сума, грн (порожньо — це справа)', day: 'День місяця', per: 'Період', pers: ['Щомісяця', 'Раз на 2 місяці', 'Щокварталу', 'Щороку'], noName: 'Без назви', by: d => `день місяця: ${d}`, task: 'Справа без суми',
    tNo: '○ Не зроблено → став галочку «Зроблено»', pNo: '○ Скоро → після оплати карткою стане «✓ Оплачено»'
  },
  en: {
    nav: 'What to change', k: 'SETTINGS WITHOUT CODE', h: 'What you can change yourself',
    lead: 'Everything is done in the sheet itself: a yellow cell is yours, the rest is calculated. Try it here: change a yellow cell and watch the result. The numbers are made up.',
    out: 'Result', tabs: ['🎨 Colors', '🔔 Notifications', '🎯 Goals', '📊 Limit', '🧾 Payments'],
    where: ['Settings tab, "Look" block', 'Settings tab, "Email notifications" block', 'Goals tab, one row per goal', 'Settings tab, "Budget" block', 'Payments tab, a new row'],
    heads: ['Look', 'How to notify', 'Holiday', 'Budget', 'New payment'],
    steps: [
      ['Pick a theme and a mode from the lists.', 'Wait about a minute: every tab is recolored.', 'Your own colors: the "Custom" theme and three colors below it. "By time of day" turns dark at 20:00.'],
      ['"Right away" is a separate email.', '"In the report" is a line in the daily email.', '"Off" means no emails.'],
      ['Type a name and a sum.', 'Pick a jar or an account: in the sheet the balance fills in by itself.', 'Put the most important goal on top.'],
      ['Type how much you plan to spend per month.', 'Taxes and transfers between your own accounts are not counted.', 'The sheet warns you at 80% and 100%.'],
      ['Or tick "Recurring payment" next to a purchase in Transactions.', 'The sheet finds the payment in the statement by itself.', 'Without a sum it is a task: tick "Done" when it is ready.']],
    theme: 'Color theme', mode: 'Light or dark', modes: ['Light', 'Dark'], themes: ['Classic', 'Calm', 'Contrast', 'Editor', 'Ocean', 'Mint', 'Sunset', 'Lavender', 'Graphite', 'Sand', 'Neon'],
    home: 'Home', cash: 'Cash →', month: 'Month', monthV: 'December 2026', spend: 'Spending', cats: ['Groceries', 'Housing', 'Transport'], req: 'Required', paid: '✓ Paid', net: 'Internet', soon: 'Due soon',
    ev: ['Large expense', 'Monthly limit 80% and 100%', 'Overdue payment'], evLine: ['Large expense · •••', '80% of the monthly limit is spent', 'Internet · overdue'], how: ['Right away', 'In the report', 'Off'], time: 'Daily report time',
    now: 'Right away', sbjNow: 'Finance: needs attention', sbjDay: 'Finance: daily report', btw: h => `Between ${h}:00 and ${h + 1}:00`, none: 'No emails about these events.', quiet: 'With no news there is no daily email. Event emails hold no amounts and no names of people.',
    todo: 'What to do', types: ['Save up', 'Keep at least'], gsum: 'Goal sum, UAH', ghave: 'Saved now (example)', tell: 'How to tell', tells: ['Right away', 'In the report', 'Calendar', 'Off'], state: 'Status',
    st: { ok: 'Normal', near: 'Attention', low: 'Important', done: 'Reached' }, tellR: ['A change of status comes as a separate email.', 'A change of status goes to the daily email.', 'An event appears in the calendar.', 'No reminders.'],
    priv: 'Emails and the calendar show percentages only. Amounts are visible only in the sheet itself.',
    lim: 'Monthly spending limit, UAH', spent: 'Already spent (example)', limPct: p => `${p}% of the limit`, noLim: 'No limit set', limS: ['Within the limit', '80% of the monthly limit is spent', 'The limit is exceeded'],
    name: 'Name', sum: 'Amount, UAH (empty = a task)', day: 'Day of month', per: 'Period', pers: ['Monthly', 'Every 2 months', 'Quarterly', 'Yearly'], noName: 'No name', by: d => `day of month: ${d}`, task: 'A task without an amount',
    tNo: '○ Not done → tick "Done"', pNo: '○ Due soon → turns into "✓ Paid" after a card payment'
  }
};
let t = D.uk, cur = 0;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const cell = (label, input) => `<label class="sd-r"><span>${label}</span>${input}</label>`;
const sel = (k, list, byIndex = true) => `<select data-k="${k}">${list.map((x, i) => { const v = byIndex ? i : x; return `<option value="${v}"${String(S[k]) === String(v) ? ' selected' : ''}>${x}</option>`; }).join('')}</select>`;
const num = k => `<input data-k="${k}" type="number" min="0" value="${S[k]}">`;
const card = html => `<div class="sd-mail">${html}</div>`, note = s => `<p class="sd-note">${s}</p>`;
const bar = (p, color) => `<div class="sd-bar"><i style="width:${Math.min(100, p)}%;background:${color}"></i></div>`;
const HOURS = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00'];

const FORM = [
  () => cell(t.theme, sel('th', t.themes)) + cell(t.mode, sel('md', t.modes)),
  () => cell(t.ev[0], sel('big', t.how)) + cell(t.ev[1], sel('lim', t.how)) + cell(t.ev[2], sel('late', t.how)) + cell(t.time, sel('time', HOURS, false)),
  () => cell(t.todo, sel('gt', t.types)) + cell(t.gsum, num('gs')) + cell(t.ghave, num('gh')) + cell(t.tell, sel('gn', t.tells)),
  () => cell(t.lim, num('ml')) + cell(t.spent, num('sp')),
  () => cell(t.name, `<input data-k="pn" type="text" maxlength="24" value="${esc(S.pn === null ? t.net : S.pn)}">`) + cell(t.sum, num('pa')) + cell(t.day, num('pd')) + cell(t.per, sel('pp', t.pers))
];
const RESULT = [
  () => {
    const c = TH[S.th][+S.md + 1], share = [34, 24, 18, 14, 10];
    const r = (a, b, css = '') => `<div class="sd-p" style="border-color:${c.line};${css}"><span>${a}</span><span>${b}</span></div>`;
    return `<div class="sd-page" style="background:${c.page}"><div class="sd-tab" style="background:${c.bg};color:${c.ink}">`
      + r(`<b>${t.home}</b>`, `<span style="color:${c.link}">${t.cash}</span>`, `color:${c.navy}`) + r(t.month, t.monthV, `background:${c.input}`) + r(`<b>${t.spend}</b>`, '', `background:${c.band};color:${c.navy}`)
      + `<div class="sd-hundred">${c.s.map((x, i) => `<i style="background:${x};flex:${share[i]}"></i>`).join('')}</div>`
      + t.cats.map((n, i) => r(`<span style="color:${c.s[i]}">▇</span> ${n}`, share[i] + '%')).join('')
      + r(t.req, `<span style="color:${c.green}">${t.paid}</span>`) + r(t.net, `<span style="color:${c.warn}">${t.soon}</span>`) + '</div></div>';
  },
  () => {
    const pick = [S.big, S.lim, S.late].map(Number), h = parseInt(S.time, 10), day = t.evLine.filter((_, i) => pick[i] === 1);
    return t.evLine.map((x, i) => pick[i] === 0 ? card(`<small>${t.now}</small><b>${t.sbjNow}</b>${x}`) : '').join('')
      + (day.length ? card(`<small>${t.btw(h)}</small><b>${t.sbjDay}</b><ul>${day.map(x => `<li>${x}</li>`).join('')}</ul>`) : '')
      + (pick.every(x => x === 2) ? note(t.none) : '') + note(t.quiet);
  },
  () => {
    const g = +S.gs, h = +S.gh, keep = +S.gt === 1, p = g > 0 ? h / g : 0;
    const st = keep ? (h < g ? 'low' : h < g * 1.1 ? 'near' : 'ok') : g > 0 && p >= 1 ? 'done' : 'ok';
    const col = { ok: '#1c3359', done: '#1e7b34', near: '#b06000', low: '#b3261e' }[st];
    return card(`<b>${t.heads[2]}</b>${bar(p * 100, col)}${Math.floor(Math.min(keep ? p : 1, p) * 100)}%<br>${t.state}: <strong style="color:${col}">${t.st[st]}</strong>`) + note(t.tellR[+S.gn]) + note(t.priv);
  },
  () => {
    const l = +S.ml, p = l > 0 ? Math.round(S.sp / l * 100) : 0, i = p >= 100 ? 2 : p >= 80 ? 1 : 0;
    return card(`<b>${t.spend}</b>` + (l > 0 ? `${bar(p, ['#1e7b34', '#b06000', '#b3261e'][i])}${t.limPct(p)}<br>${t.limS[i]}` : t.noLim)) + note(t.priv);
  },
  () => {
    const task = !+S.pa, d = Math.min(31, Math.max(1, Math.round(+S.pd) || 1));
    return card(`<b>${esc((S.pn === null ? t.net : S.pn) || t.noName)}</b>${task ? t.task + ' · ' : ''}${t.pers[+S.pp]} · ${t.by(d)}<br>${task ? t.tNo : t.pNo}`) + note(t.priv);
  }
];
const result = () => { $('sd-out').innerHTML = RESULT[cur](); };
function show(i) {
  cur = i;
  $('sd-tabs').innerHTML = t.tabs.map((x, j) => `<button class="btn" type="button" aria-pressed="${j === i}" data-t="${j}">${x}</button>`).join('');
  $('sd-form').innerHTML = `<div class="sd-cap">${t.where[i]}</div><div class="sd-sheet"><div class="sd-r sd-h">${t.heads[i]}</div>${FORM[i]()}</div><ol class="sd-steps">${t.steps[i].map(x => `<li>${x}</li>`).join('')}</ol>`;
  result();
}
$('sd-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { show(+b.dataset.t); $('sd-tabs').children[cur].focus(); } });
$('sd-form').addEventListener('input', e => { const k = e.target.dataset.k; if (k) { S[k] = e.target.value; result(); } });
window.renderSettingsDemo = lang => {
  t = D[lang];
  $('nl-tune').textContent = t.nav; $('sk-tune').textContent = t.k; $('st-tune').textContent = t.h; $('sp-tune').textContent = t.lead; $('sd-cap-out').textContent = t.out;
  show(cur);
};
})();
