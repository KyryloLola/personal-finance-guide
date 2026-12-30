// Single source of truth for Landing Page, 2D Circuit Map & 3D Layered Map (edit ONLY this file).
// Layers: 0 = Entry, 1 = Core, 2 = Views, 3 = Outputs
// Kind:   'v' = visible tab, 'h' = hidden service tab, 'e' = external service
// Type:   'f' = formula, 's' = Apps Script, 'n' = nav (#gid=), 'd' = dropdown

window.ARCH_DATA = {
  // Default template URL used by the "Copy to my Google Drive" widget on index.html
  templateUrl: 'https://docs.google.com/spreadsheets/d/1zeourMCQeAgSdCFlPPfFo6Z4XWe2RxXVn8UzwO-LQtg/edit',

  // [id, layer, kind, x2d, y2d, x3d, z3d, ukName, enName, ukSub, enSub, ukManual, enManual, ukAuto, enAuto]
  nodes: [
    ['MONO', 0, 'e',   40,  90, -200,  -80, 'Monobank API',    'Monobank API',    '1 хв виписка · 15 хв баланси',    '1m statements · 15m balances',   'Одноразовий токен у User Properties',            'One-time token in User Properties',          'syncMonobank тягне баланси, курси USD/EUR і виписку',        'syncMonobank pulls balances, FX rates & statements'],
    ['CS',   0, 'v',   40, 205,  -40,   95, 'Готівка',         'Cash',            '6 формул · швидкий ввід',         '6 formulas · quick entry',       'Форма зверху або рядки нижче',                   'Top quick form or rows below',               'cashEdited_ дзеркалить рядки в Транзакції; формули рахують залишок', 'cashEdited_ mirrors rows to Transactions; formulas compute balance'],
    ['SE',   0, 'v',   40, 320,  130,  -70, 'Налаштування',    'Settings',        '56 формул · шини E:H',            '56 formulas · buses E:H',        'Ліміт, сповіщення, мова, валюта, тема, робота й податки', 'Limit, alerts, language, currency, theme, work and taxes',   'Приховані E:H формують списки місяців, категорій і рахунків', 'Hidden E:H build live lists of months, categories & accounts'],
    ['ST',   0, 'v',   40, 445,  220,   85, 'Початок роботи',  'Getting started', '0 формул · онбординг',            '0 formulas · onboarding',        'Гід запуску (нічого вводити не треба)',          'Setup guide (no input needed)',              'Ховається після підключення Monobank',                       'Hidden after connecting Monobank'],

    ['TX',   1, 'v',  350,  90, -120,  -20, 'Транзакції',      'Transactions',    'Головна база · 4 ARRAYFORMULA',   'Master ledger · 4 ARRAYFORMULA', 'Категорія (C), схожі (F), регулярний (G)',       'Category (C), similar (F), recurring (G)',   'B: грн · L: тип · M: місяць · Q: сума вибраного рахунку',    'B: UAH · L: type · M: month · Q: picked account sum'],
    ['AC',   1, 'h',  350, 220,  110,  -90, 'Рахунки (дані)',  'Accounts (data)', 'Прихована · 2 формули',           'Hidden · 2 formulas',            'Початковий баланс ручних рахунків (J)',          'Starting balance for manual accounts (J)',   'Баланси/кредити Monobank + конвертація USD/EUR у грн',       'Monobank balances/credit + UAH FX conversion'],
    ['CA',   1, 'h',  350, 345,  130,   85, 'Категорії',       'Categories',      'Прихована · 139 формул',          'Hidden · 139 formulas',           'Список категорій, тип, видимість',               'Category list, type, visibility',            'Рахує суми за фільтрами Головної (E3, E4, E8, E9)',          'Sums each category for active Home filters (E3, E4, E8, E9)'],
    ['RU',   1, 'h',  350, 470, -195,  110, 'Правила',         'Rules',           'Прихована · авто-категорії',      'Hidden · auto-categorizer',      'Правила «Опис містить / MCC → категорія»',       '"Description contains / MCC → category"',    'Поповнюється learnCategory_ при галочці P',                   'Appended by learnCategory_ when P is ticked'],

    ['HM',   2, 'v',  690,  65,  -40,  -95, 'Головна',         'Home',            '177 формул · процесор E3:E18',    '177 formulas · engine E3:E18',   '3 фільтри: місяць (B3), рахунок (B4), кат. (B66)', '3 pickers: month (B3), acc (B4), cat (B66)', 'Підсумки, ліміт, топ витрат, найближчий платіж; рядки 83–112: обов’язкове й «Понад норму»', 'Totals, limit, top spend, next bill; rows 83–112: required payments and "Above the norm"'],
    ['HI',   2, 'v',  690, 185, -205,  -20, 'Звіт за рік',     'Annual Report',   '74 формули · 2 роки',             '74 formulas · 2-year compare',   'Вибір 2 років (B3, D3)',                         'Pick 2 years (B3, D3)',                      'Тягне Транзакції (O), Категорії і фільтр Головної',          'Pulls Transactions (O), Categories & Home account filter'],
    ['SU',   2, 'v',  690, 290,  145,  -65, 'Платежі',         'Payments',        '13 формул на рядок · регулярні',  '13 formulas per row · recurring', 'Додаються вручну або галочкою G; справи без суми — «Зроблено»', 'Added manually or via col G; tasks without an amount: "Done" tick', 'Статус, дата, «Надіслано» і підсумки B3:B6 з Транзакцій; для людей — сума за місяць', 'Status, date, "Sent" and totals B3:B6 from Transactions; people: sum of the month'],
    ['GO',   2, 'v',  690, 395,  195,   75, 'Цілі',            'Goals',           'Накопичити або тримати',          'Save up or keep at least',       'Назва, сума, джерело, дедлайн, тип, сповіщення', 'Name, sum, source, deadline, type, alerts',  'Тягне Рахунки (дані), Інвестиції, сплачене з Платежів',       'Reads Accounts (data), Investments, paid sums of Payments'],
    ['INV',  2, 'v',  690, 500,   20,  110, 'Інвестиції',      'Investments',     '68 формул · портфель',            '68 formulas · portfolio',        'Тип активу, поточна оцінка',                     'Asset type, current market value',           'Тягне вкладення/виплати з Транзакцій, віддає B5 на Головну', 'Pulls flows from Transactions, feeds B5 to Home'],
    ['AV',   2, 'v',  690, 605, -145,  105, 'Рахунки',         'Accounts',        'Вітрина + ручна форма',           'Balance view + manual form',     'Ручна форма операцій + початкові баланси',       'Manual tx form + starting balances',         'Перебудовується accountsView_ із Рахунки (дані)',            'Rebuilt by accountsView_ from Accounts (data)'],

    ['PN',   2, 'v',  690, 710,   45,  -30, 'Мій план',        'My plan',         '33 формули · калькулятор',        '33 formulas · calculator',       'Своя цифра, мета, скорочення витрат (C)',        'Own numbers, goal, spending cut (C)',        'Колонка B з таблиці: середнє за 3 останні повні місяці, платежі, банки', 'Column B from the table: averages of the last 3 full months, payments, jars'],

    ['MAIL', 3, 'e', 1030, 155, -140,    0, 'Email',           'Email Alerts',    '10_notifications.gs · без сум',   '10_notifications.gs · private',  'Режими в Налаштуваннях (Одразу / У звіті / Вимкнено)', 'Modes in Settings (Right away / In the report / Off)', 'Щоденний звіт з блоком обов’язкового + термінові листи (без сум)', 'Daily report with the required block + urgent emails (no amounts)'],
    ['CAL',  3, 'e', 1030, 310,   30,  -20, 'Google Calendar', 'Google Calendar', 'Календар «Finance»',              '"Finance" calendar',             'Режим «Календар» у Платежах / дедлайни Цілей',   '"Calendar" in Payments / Goal deadlines',    'paymentsDaily створює події без сум для платежів і цілей',   'paymentsDaily creates amount-free events'],
    ['DRV',  3, 'e', 1030, 465,  185,   25, 'Google Drive',    'Drive Backup',    '17_backup.gs · 1-го о 03:00',     '17_backup.gs · 1st @ 03:00',     'Або меню «Зробити бекап зараз»',                 'Or menu "Backup now"',                       'Експортує .xlsx (до 3 файлів, ротація найстарішого)',        'Exports .xlsx (max 3 files, rotates oldest)']
  ],

  // [from, to, type('f'|'s'|'n'|'d'), ukLabel, enLabel]
  edges: [
    // Apps Script ('s')
    ['MONO', 'TX',   's', 'Виписка (1 рахунок/хв)',             'Statements (1 acc/min)'],
    ['MONO', 'AC',   's', 'Баланси і кредити (15 хв)',          'Balances & credit (15m)'],
    ['MONO', 'SE',   's', 'Курси USD / EUR (B41:B42)',          'USD / EUR FX rates (B41:B42)'],
    ['CS',   'TX',   's', 'cashEdited_ дзеркалить рядки',       'cashEdited_ syncs cash rows'],
    ['AV',   'TX',   's', 'Ручна форма додає операцію',         'Manual form adds operation'],
    ['AV',   'AC',   's', 'Початкові баланси ручних рахунків',  'Manual starting balances'],
    ['AC',   'AV',   's', 'accountsView_ рендерить вітрину',    'accountsView_ builds view'],
    ['RU',   'TX',   's', 'Авто-категоризація MCC/текст',       'Auto-categorize MCC/text'],
    ['TX',   'RU',   's', 'Галочка F → зберегти правило',       'Checkbox F → save rule'],
    ['TX',   'SU',   's', 'Галочка G → додати платіж',          'Checkbox G → add payment'],
    ['SE',   'HM',   's', 'Зміна теми/валюти оновлює стиль',    'Theme/currency updates style'],
    ['TX',   'MAIL', 's', 'Велика витрата / тижневий звіт',     'Large expense / weekly digest'],
    ['AC',   'MAIL', 's', 'Мало грошей на картці',              'Low balance alert'],
    ['SU',   'MAIL', 's', 'Обов’язкове, прострочене, підписки', 'Required, overdue, subscriptions'],
    ['SE',   'MAIL', 's', 'Режими, день інвойсу, податки ФОП',  'Modes, invoice day, FOP taxes'],
    ['SU',   'CAL',  's', 'Події регулярних платежів',          'Recurring bill events'],
    ['GO',   'CAL',  's', 'Дедлайни й сповіщення цілей',        'Goal deadlines and alerts'],
    ['GO',   'MAIL', 's', 'Суму зменшено, нижче мінімуму',      'Sum went down, below the minimum'],
    ['TX',   'DRV',  's', 'Повний експорт таблиці в .xlsx',     'Full workbook .xlsx backup'],

    // Formulas ('f')
    ['SE',   'AC',   'f', 'Курси USD/EUR (B41:B42)',            'USD/EUR rates (B41:B42)'],
    ['TX',   'AC',   'f', 'Суми ручних рахунків',               'Manual account totals'],
    ['CA',   'TX',   'f', 'VLOOKUP типу (L2)',                  'VLOOKUP type (L2)'],
    ['HM',   'TX',   'f', 'Фільтр рахунку E4 → кол. Q',         'Account filter E4 → col Q'],
    ['TX',   'HM',   'f', 'Витрати, доходи, податки, відкладене', 'Spend, income, taxes, saved'],
    ['AC',   'HM',   'f', 'Картки, ФОП, банки, кредит',         'Cards, FOP, jars, credit'],
    ['CA',   'HM',   'f', 'Топ категорій (A, F, G)',            'Top categories (A, F, G)'],
    ['SE',   'HM',   'f', 'Ліміт B9, місяць E:F, валюта B49:B50', 'Limit B9, month E:F, FX B49:B50'],
    ['SU',   'HM',   'f', 'Ще заплатити B3, оплачено B5, понад норму, дати', 'Still to pay B3, paid B5, above the norm, dates'],
    ['INV',  'HM',   'f', 'Вартість інвестицій B5',             'Portfolio value B5'],
    ['TX',   'HI',   'f', 'Операції по місяцях і роках (Q)',    'Monthly & yearly ops (Q)'],
    ['CA',   'HI',   'f', 'Список витратних категорій',         'Expense category list'],
    ['HM',   'HI',   'f', 'Фільтр рахунку B4 / E4',             'Account filter B4 / E4'],
    ['TX',   'SU',   'f', 'Фактичні оплати; для людей — сума за місяць', 'Matched payments; people: sum of the month'],
    ['TX',   'INV',  'f', 'Вкладення і виплати',                'Contributions & payouts'],
    ['AC',   'GO',   'f', 'Баланси банок і рахунків',           'Jar & account balances'],
    ['SU',   'GO',   'f', 'Ще заплатити цього місяця B3',       'Still to pay this month B3'],
    ['TX',   'CS',   'f', 'Історія готівки за місяць',          'Cash history this month'],
    ['AC',   'CS',   'f', 'Початковий залишок готівки',         'Cash starting balance'],
    ['HM',   'CA',   'f', 'Активні фільтри E3, E4, E8, E9',     'Active filters E3, E4, E8, E9'],
    ['TX',   'CA',   'f', 'Суми по кожній категорії',           'Category totals'],
    ['TX',   'SE',   'f', 'Унікальні місяці → E:F',             'Unique months → E:F'],
    ['CA',   'SE',   'f', 'Активні категорії → G',              'Active categories → G'],
    ['AC',   'SE',   'f', 'Рахунки без банок → H',              'Accounts excl. jars → H'],

    ['TX',   'PN',   'f', 'Середні за 3 місяці + витрати попереднього', '3-month averages + previous month spending'],
    ['SU',   'PN',   'f', "Обов'язкові й тимчасові платежі",     'Required and temporary payments'],
    ['AC',   'PN',   'f', 'Гроші в банках',                     'Money in jars'],

    // Navigation hyperlinks ('n')
    ['HM',   'PN',   'n', 'B103: Мій план →',                   'B103: My plan →'],
    ['PN',   'HM',   'n', 'C1: ← Головна',                      'C1: ← Home'],
    ['HM',   'CS',   'n', 'B1: 💵 Готівка →',                   'B1: 💵 Cash →'],
    ['CS',   'HM',   'n', 'D1: ← Головна',                      'D1: ← Home'],
    ['HM',   'AV',   'n', 'B10: Рахунки →',                     'B10: Accounts →'],
    ['AV',   'HM',   'n', '← Головна',                          '← Home'],
    ['AV',   'TX',   'n', 'B3: Транзакції →',                   'B3: Transactions →'],
    ['HM',   'TX',   'n', 'B18, B65: Транзакції →',             'B18, B65: Transactions →'],
    ['HM',   'SU',   'n', 'B36, B83, A38: Платежі →',           'B36, B83, A38: Payments →'],
    ['HM',   'HI',   'n', 'B40: Звіт за рік →',                 'B40: Annual Report →'],

    // Dropdown validations ('d')
    ['SE',   'HM',   'd', 'Списки: місяці E, рахунки H, категорії G', 'Lists: months E, accounts H, categories G'],
    ['SE',   'TX',   'd', 'Активні категорії G → кол. C',       'Active categories G → col C'],
    ['SE',   'RU',   'd', 'Активні категорії G → кол. C',       'Active categories G → col C'],
    ['CA',   'CS',   'd', 'Усі категорії → C8, C13:C512',       'All categories → C8, C13:C512'],
    ['CA',   'AV',   'd', 'Усі категорії → B6',                 'All categories → B6'],
    ['AC',   'GO',   'd', 'Усі рахунки → C2:C30',               'All accounts → C2:C30'],
    ['AC',   'AV',   'd', 'Усі рахунки → B4',                   'All accounts → B4']
  ],

  // Key formulas / script entrypoints per node: [cellOrFn, ukExplain, enExplain, exactFormulaOrCode]
  formulas: {
    HM: [
      ['E3', 'Дата 1-го числа вибраного місяця (з Налаштувань E:F)', '1st day of selected month (from Settings E:F)', "=IFERROR(VLOOKUP(B3;'Settings'!$E$2:$F$300;2;FALSE);EOMONTH(TODAY();-1)+1)"],
      ['E4', 'Фільтр рахунку: «*» для всіх або точна назва рахунку', 'Account filter: "*" for all or exact account name', '=IF(B4="All accounts";"*";B4)'],
      ['E5', 'Витрати за місяць (без банок, єПідтримки і податків)', 'Monthly spending (excl. jars, eSupport & taxes)', "=-(SUMIFS('Transactions'!B:B;'Transactions'!M:M;$E$3;'Transactions'!H:H;$E$4;'Transactions'!H:H;$E$8;'Transactions'!H:H;$E$9;'Transactions'!H:H;\"<>Jar «*\";'Transactions'!L:L;\"Expense\")/$E$17)+(SUMIFS('Transactions'!B:B;...;'Transactions'!C:C;\"Taxes and fees\")/$E$17)"],
      ['B15', 'Усього грошей: Картки + ФОП + Банки + Інвестиції', 'Total money: Cards + FOP + Jars + Investments', '=B11+B12+B13+B14'],
      ['B19', 'Скільки було на початок місяця (відмотує рух назад)', 'Balance on the 1st of month (rewinds later flows)', '=E10-E11-E12'],
      ['B23', 'Різниця на конвертацію валют / власні перекази', 'FX conversion & internal transfers delta', '=B35-(B19+B20-B24-B25-B32)'],
      ['E14', 'Дата найближчого неоплаченого платежу з Платежів', 'Nearest unpaid due date from Payments', "=MINIFS('Payments'!I11:I60;'Payments'!F11:F60;\"<>Paid\";'Payments'!F11:F60;\"<>Inactive\";'Payments'!F11:F60;\"<>Cancelled\";'Payments'!F11:F60;\"<>Later\";'Payments'!I11:I60;\">0\";'Payments'!A11:A60;\"<>\")"],
      ['A84:B85', 'Обов’язкове цього місяця: скільки оплачено і скільки ще заплатити', 'Required this month: how much is paid and still to pay', "=N('Payments'!B5)/$E$17"],
      ['B104:B110', 'Понад норму по місяцях: цей місяць і три попередні', 'Above the norm by month: this month and three before', "=SUM('Payments'!Q11:Q60)/$E$17"],
      ['E17:E18', 'Курс і символ вибраної основної валюти (₴ / $ / €)', 'FX rate & symbol of chosen display currency', "=IF(N('Settings'!$B$49)>0;'Settings'!$B$49;1)"]
    ],
    TX: [
      ['B2', 'Авто-сума в гривнях для всіх рядків (сума × курс)', 'Auto UAH amount for every row (amount × rate)', '=ARRAYFORMULA(IF(LEN(I2:I);I2:I*IF(LEN(K2:K);K2:K;1);))'],
      ['L2', 'Авто-тип операції через VLOOKUP у Категорії', 'Auto operation type via VLOOKUP into Categories', "=ARRAYFORMULA(IF(LEN(I2:I);IFERROR(VLOOKUP(C2:C;'Categories'!A2:B;2;FALSE);IF(I2:I>0;\"Income\";\"Expense\"));))"],
      ['M2', 'Місяць операції (1-ше число місяця для швидких SUMIFS)', 'Month bucket (1st day of month for fast SUMIFS)', '=ARRAYFORMULA(IF(LEN(D2:D);DATE(YEAR(D2:D);MONTH(D2:D);1);))'],
      ['Q2', 'Сума для вибраного на Головній рахунку (живить Звіт за рік)', 'Amount for active Home account (feeds Annual Report)', "=ARRAYFORMULA(IF(LEN(B2:B);IF(('Home'!$E$4=\"*\")+(H2:H='Home'!$E$4);B2:B;0);))"]
    ],
    AC: [
      ['D2', 'Конвертація балансів USD / EUR у гривню за курсом Налаштувань', 'Convert USD / EUR balances to UAH via Settings FX', "=ARRAYFORMULA(IF(LEN(A2:A);C2:C*IF(B2:B=\"USD\";'Settings'!$B$41;IF(B2:B=\"EUR\";'Settings'!$B$42;1));))"],
      ['J2:J40', 'Початкові баланси для ручних рахунків (Готівка та інші банки)', 'Starting balances for manual accounts (Cash & other banks)', 'manualBalances_() + SUMIFS(Transactions!I:I)']
    ],
    CA: [
      ['F2:G60', 'Суми по кожній категорії за активним фільтром Головної', 'Monthly sum per category for active Home filters', "=SUMIFS('Transactions'!B:B;'Transactions'!M:M;'Home'!$E$3;'Transactions'!H:H;'Home'!$E$4;'Transactions'!C:C;A2)"],
      ['L1:S1', 'Топ-8 найбільших категорій витрат за місяць', 'Top 8 spending categories of the month', "=IF(LARGE('Categories'!$G$2:$G$60;1)>0;INDEX($A$2:$A$60;MATCH(LARGE('Categories'!$G$2:$G$60;1);'Categories'!$G$2:$G$60;0));\"\")"]
    ],
    SE: [
      ['E3:F300', 'Живий список усіх місяців від найпершої транзакції до сьогодні', 'Live list of all months from first transaction to today', "=LET(start;IF(COUNT('Transactions'!D2:D300)=0;TODAY();MIN('Transactions'!D2:D300));months;(YEAR(TODAY())-YEAR(start))*12+MONTH(TODAY())-MONTH(start)+1;EDATE(EOMONTH(TODAY();-1)+1;-SEQUENCE(MAX(1;months);1;0)))"],
      ['G2', 'Список активних категорій (без «Не використовую»)', 'Active categories list (excluding disabled ones)', "=FILTER('Categories'!A2:A300;'Categories'!A2:A300<>\"\";'Categories'!E2:E300<>\"Not used\")"],
      ['H2', 'Список рахунків для вибору на Головній (без банок)', 'Account picker list for Home (excluding jars)', "=VSTACK(\"All accounts\";FILTER('Accounts (data)'!A2:A300;'Accounts (data)'!A2:A300<>\"\";'Accounts (data)'!E2:E300<>\"Jar\"))"],
      ['B49:B50', 'Активний курс і символ вибраної валюти відображення', 'Active FX divisor & currency symbol', '=IF(LEFT(B26;1)="$";IF(N(B41)>0;B41;1);IF(LEFT(B26;1)="€";IF(N(B42)>0;B42;1);1))']
    ],
    SU: [
      ['B4:B6', 'Обов’язкове за місяць, оплачено і понад норму', 'Required this month, paid, above the norm', '=SUMPRODUCT(U11:U60*B11:B60)'],
      ['L11:L60', 'Надіслано цього місяця (для людей — сума переказів у межах норми)', 'Sent this month (people: all transfers, up to the norm)', '=IF(N11=1;MAX(0;MIN(B11;P11-…));P11)'],
      ['B3', 'Ще заплатити до кінця місяця (для людей — без уже надісланого)', 'Still to pay this month (people: minus what is already sent)', '=SUMPRODUCT((A11:A60<>"")*(I11:I60<>"")*(I11:I60<=EOMONTH(TODAY();0))*(F11:F60<>"Inactive")*(F11:F60<>"Cancelled")*(B11:B60-(N11:N60=1)*L11:L60))'],
      ['H11', 'Остання оплата з Транзакцій: для людей — останній переказ, решта — за словом і сумою ±25%', 'Last payment in Transactions: people by the last transfer, the rest by word and ±25% amount', "=IF(N11=1;MAXIFS(…;\"<0\");LET(d;MAXIFS('Transactions'!D2:D;'Transactions'!A2:A;\"*\"&IF(G11=\"\";A11;G11)&\"*\";'Transactions'!B2:B;\"<=\"&-B11*0.75;'Transactions'!B2:B;\">=\"&-B11*1.25);IF(d=0;\"\";d)))"],
      ['F11', 'Авто-статус: Оплачено / Частково / Не оплачено / Скоро / Очікується / Згодом / Завершено; для справ — Зроблено / Не зроблено', 'Auto status: Paid / Partly / Not paid / Due soon / Upcoming / Later / Finished; tasks: Done / Not done', '=IF(K11=TRUE;"Cancelled";IF(AND(W11<>"";W11<=EOMONTH(TODAY();-1));"Finished";IF(V11>EOMONTH(TODAY();0);"Later";IF(I11>EOMONTH(TODAY();0);"Paid";IF(AND(N11=1;L11>0);"Partly";…)))))']
    ],
    GO: [
      ['D2', 'Поточний накопичений баланс із прив’язаної банки/рахунку', 'Current saved balance from linked jar/account', "=IF(LEN(A2:A30);IFERROR(VLOOKUP(C2:C30;'Accounts (data)'!A2:D30;4;FALSE);0);)"],
      ['I2', 'Скільки відкладати щомісяця (до дедлайну або середній темп)', 'Monthly pace needed (until deadline or average since start)', '=IF(F2=0;0;IF(H2<>"";F2/MAX(1;monthsLeft);D2/MAX(1;monthsSinceStart)))'],
      ['J2', 'Текстовий прогрес-бар (10 сегментів, працює навіть в .xlsx)', 'Portable 10-segment text progress bar (works in .xlsx)', '=REPT("▓";ROUND(E2*10;0))&REPT("░";10-ROUND(E2*10;0))']
    ],
    INV: [
      ['B5', 'Поточна вартість усього портфеля (йде на Головну B14)', 'Total portfolio market value (feeds Home B14)', '=SUMPRODUCT((A10:A30<>"")*IF(F10:F30="";IFERROR(D10:D30-E10:E30;0);IFERROR(F10:F30*1;0)))'],
      ['D10 / E10', 'Вкладено та виплати по активу з Транзакцій за ключовим словом', 'Contributions & payouts matched in Transactions by keyword', "=-SUMIFS('Transactions'!B:B;'Transactions'!A:A;\"*\"&C10&\"*\";'Transactions'!B:B;\"<0\")"]
    ],
    HI: [
      ['B7:B9', 'Доходи й витрати за 2 обрані роки (через колонку Q)', 'Income & spending for 2 chosen years (via col Q)', "=MAP(B6:C6;LAMBDA(y;-SUMPRODUCT((YEAR('Transactions'!M2:M)=y)*('Transactions'!L2:L=\"Expense\");'Transactions'!Q2:Q)))"],
      ['B15', 'Матриця 12 місяців × 2 роки для порівняння витрат', '12 months × 2 years spending comparison matrix', "=MAKEARRAY(12;2;LAMBDA(r;c;-SUMPRODUCT(('Transactions'!M2:M=DATE(IF(c=1;$B$3;$D$3);r;1))*('Transactions'!L2:L=\"Expense\");'Transactions'!Q2:Q)))"],
      ['A62', 'Топ-10 людей/отримувачів переказів за два роки', 'Top 10 people / transfer recipients across 2 years', "=ARRAY_CONSTRAIN(SORT(FILTER(HSTACK(u;a;b);(a>0)+(b>0));2;FALSE);10;3)"]
    ],
    CS: [
      ['B2:D2', 'Залишки в ₴, $ і € (усі операції рахунку + його старт)', 'Balances in ₴, $ and € (all ops of the account + its start)', "=SUMIFS('Transactions'!$I:$I;'Transactions'!$H:$H;\"Cash\")+IFERROR(INDEX('Accounts (data)'!$J:$J;MATCH(\"Cash\";'Accounts (data)'!$A:$A;0));0)"],
      ['D3 / D4', 'Витрати та надходження готівкою за поточний місяць', 'Cash spent & received this month', "=SUMIFS('Transactions'!$B:$B;'Transactions'!$H:$H;\"Cash\";'Transactions'!$B:$B;\"<0\";'Transactions'!$D:$D;\">=\"&(EOMONTH(TODAY();-1)+1))"],
      ['D5', 'Кількість записів готівкою з категорією «Нерозібране»', 'Count of cash entries marked "Unsorted"', "=COUNTIFS('Transactions'!$H:$H;\"Cash\";'Transactions'!$C:$C;\"Unsorted\")"]
    ],
    PN: [
      ['B4:B9', 'Дохід, обов’язкове, податки, решта витрат і тимчасовий платіж на місяць', 'Income, required, taxes, other spending and the temporary payment per month', '20_plan.gs → planFormulas_()'],
      ['B12', 'Подушка: усе, що йде за місяць (C26), × 1, 3 або 6', 'Cushion: everything a month takes (C26) × 1, 3 or 6', '=IF(C12="Cushion 1 month";1;IF(C12="Cushion 3 months";3;IF(C12="Cushion 6 months";6;0)))*C26'],
      ['C22:C26', 'З чого складається подушка: витрати попереднього місяця, податки, рідкі платежі, відкладене, разом', 'What the cushion is made of: spending of the previous month, taxes, rare payments, money put aside, total', '=SUM(C22:C25)'],
      ['C16', 'Лишається на місяць, поки є тимчасовий платіж', 'Left per month while the temporary payment lasts', '=C17-IF(D9>0;D8;0)'],
      ['C17', 'Лишається на місяць після тимчасового платежу', 'Left per month after the temporary payment', '=D4-D5-D6-D7*(1-N(C11))'],
      ['C18', 'За скільки місяців збереться мета', 'How many months the goal takes', '=IF(D18="";"—";IF(D18=0;"Done";IF(D18>600;"—";D18&" mo.")))']
    ],
    AV: [
      ['accountsView_()', 'Перебудовує красиву вітрину карток, ФОП і банок з Рахунки (дані)', 'Rebuilds visual cards/FOP/jars showcase from Accounts (data)', '16_manual.gs → accountsView_()'],
      ['addManualTx_()', 'Записує ручну операцію з форми у Транзакції й оновлює баланс', 'Writes manual form entry into Transactions & refreshes balance', '16_manual.gs → avEdited_() → addManualTx_()']
    ],
    RU: [
      ['categorize_()', 'Перевіряє правила за текстом опису і MCC-кодом при імпорті', 'Matches description text & MCC code rules on import', '04_categorization.gs → categorize_(desc, mcc, amount)'],
      ['learnCategory_()', 'Коли ставиш галочку F в Транзакціях — додає нове правило', 'Checking col F in Transactions appends a new rule here', '08_demo.gs → learnCategory_(range)']
    ],
    MONO: [
      ['syncMonobank()', 'Запускається щохвилини; 1 запит виписки / 61 с (ліміт банку)', 'Runs every minute; 1 statement request / 61s (bank rate limit)', '03_monobank.gs → syncMonobank() + monoGet_()'],
      ['INFO_EVERY_S', 'Раз на 15 хв оновлює баланси всіх карток і курси USD / EUR', 'Every 15 min refreshes all card balances & USD / EUR FX', 'GET /personal/client-info + GET /bank/currency']
    ],
    MAIL: [
      ['paymentsDaily()', 'Щоранку (час із Налаштувань) шле один короткий дайджест', 'Every morning (Settings hour) sends one concise digest', '10_notifications.gs → sendMailHtml_()'],
      ['requiredBlock_()', 'Обов’язкове за місяць: назви, дати й % понад норму, без сум', 'Required this month: names, dates and % above the norm, no amounts', '19_required.gs → requiredBlock_()'],
      ['subsCheck_()', 'Підписку списано двічі за місяць або дорожче більш ніж на 10%', 'A subscription charged twice in a month or more than 10% dearer', '19_required.gs → subsCheck_(now)'],
      ['workReminders_()', 'Інвойс і податки ФОП 3 групи; вимкнено, доки не заповнено Налаштування B35:B38', 'Invoice and FOP group 3 taxes; off until Settings B35:B38 are filled in', '19_required.gs → workReminders_(now)'],
      ['sendUrgent_()', 'Одразу шле алерт при ліміті, малому балансі або великій витраті', 'Sends instant alert on limit, low balance, or large spend', '10_notifications.gs → CRITICAL_ (privacy: % and ••• only)']
    ],
    CAL: [
      ['syncPaymentsCalendar()', 'Створює повторювані події в календарі «Finance» без сум', 'Creates recurring amount-free events in "Finance" calendar', '09_payments.gs → CalendarApp.createAllDayEventSeries()']
    ],
    DRV: [
      ['monthlyBackup()', '1-го числа о 03:00 експортує .xlsx у папку «Finance backup» (до 3 файлів)', 'On 1st @ 03:00 exports .xlsx into "Finance backup" (max 3 files)', '17_backup.gs → export?format=xlsx → DriveApp']
    ],
    ST: [
      ['hideTechSheets_()', 'Ховає «Початок роботи» після підключення Monobank', 'Hides "Getting started" once Monobank is connected', '02_menu.gs → onOpenInstalled()']
    ]
  }
};

// Language of the landing and the maps: ?lang=uk|en, then the last choice, then English.
window.pfLang = {
  get() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'uk' || q === 'en') return q;
    try { return localStorage.getItem('pf_lang') === 'uk' ? 'uk' : 'en'; } catch (e) { return 'en'; }
  },
  set(lang) {
    try { localStorage.setItem('pf_lang', lang); } catch (e) {}
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.set('lang', lang); history.replaceState(null, '', u); }
  }
};
