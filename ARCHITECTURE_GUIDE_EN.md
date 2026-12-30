# Architecture Guide: Personal Finance with Monobank

This handbook explains how the Google Sheet and its Apps Script work under the hood — like a circuit board diagram: where data enters, where it lives, how formulas pull from each tab, and what background automation runs.

> **Interactive viewers (open directly in any browser offline):**
> - [2D Circuit Map (wiring, formulas, links & triggers)](./architecture-map-2d.html)
> - [3D Layered Map (4 architectural layers with live pulses)](./architecture-map-3d.html)
> - Українська версія: [ARCHITECTURE_GUIDE_UK.md](./ARCHITECTURE_GUIDE_UK.md)

---

## 1. Core Design Principle

The spreadsheet is built as a **4-layer circuit board**:

1. **Data Entry Points** — where new numbers and preferences enter (`Monobank API`, `Cash` tab, manual form in `Accounts`, category/checkbox edits in `Transactions`, `Settings`).
2. **Data Core** — the single source of truth (`Transactions`, plus hidden `Accounts (data)`, `Categories`, and `Rules`).
3. **Views & Reports** — dashboards that **store almost nothing** and pull everything via live formulas (`Home`, `Annual Report`, `Payments`, `Goals`, `My plan`, `Investments`, `Accounts`).
4. **External Outputs** — what Apps Script sends out (`Email`, `Google Calendar`, monthly `.xlsx` backup to `Google Drive`).

```mermaid
flowchart LR
  subgraph IN["1. DATA ENTRY POINTS"]
    MONO["Monobank API (1 min / 15 min)"]
    CASH_IN["Cash tab (quick entry)"]
    ACC_IN["Accounts tab (manual form + starting balances)"]
    TX_IN["Transactions tab (categories & checkboxes)"]
    SET_IN["Settings tab (limit, currency, theme, work and taxes)"]
  end

  subgraph CORE["2. DATA CORE"]
    TX["Transactions (all operations)"]
    AC["Accounts (data) [hidden]"]
    CA["Categories [hidden]"]
    RU["Rules [hidden]"]
  end

  subgraph UI["3. VIEWS & REPORTS"]
    HM["Home (monthly dashboard)"]
    HI["Annual Report (2-year compare)"]
    SU["Payments (recurring, required this month)"]
    GO["Goals (savings & jars)"]
    PN["My plan (calculator)"]
    INV["Investments (portfolio)"]
    AV["Accounts (balance view)"]
  end

  subgraph OUT["4. EXTERNAL OUTPUTS"]
    MAIL["Email (daily report + urgent)"]
    CAL["Google Calendar (reminders)"]
    DRV["Google Drive (.xlsx backup)"]
  end

  MONO --> TX
  MONO --> AC
  MONO --> SET_IN
  CASH_IN --> TX
  ACC_IN --> TX
  ACC_IN --> AC
  TX_IN --> RU
  TX_IN --> SU

  RU -.->|"auto-categorize"| TX
  CA --> TX
  SET_IN --> AC

  TX --> HM
  TX --> HI
  TX --> SU
  TX --> INV
  TX --> CASH_IN
  AC --> HM
  AC --> GO
  AC --> AV
  AC --> CASH_IN
  CA --> HM
  CA --> HI
  SU --> HM
  SU --> GO
  TX --> PN
  SU --> PN
  AC --> PN
  INV --> HM
  SET_IN --> HM

  SU --> CAL
  GO --> CAL
  TX --> MAIL
  AC --> MAIL
  SU --> MAIL
  SET_IN --> MAIL
  TX -.->|"full spreadsheet export"| DRV
```

---

## 2. Formula Wiring (What Pulls From Where)

An arrow `A --> B` means: **tab B reads values from tab A using live formulas** (`SUMIFS`, `ARRAYFORMULA`, `VLOOKUP`, `FILTER`, `MINIFS`).

```mermaid
flowchart TD
  TX["Transactions (G: UAH amount, I: type, J: month, O: selected account)"]
  AC["Accounts (data) [hidden] (D: UAH balance, E: type, I: credit limit)"]
  CA["Categories [hidden] (A: name, B: type, F:G: monthly sums)"]
  SE["Settings (B9: limit, B41:B42: FX rates, B49:B50: currency, E:H: lists)"]

  HM["Home (177 formulas including helpers E3:E18)"]
  HI["Annual Report (74 formulas)"]
  SU["Payments (13 formulas per row + totals B3:B6)"]
  GO["Goals (35 formulas)"]
  PN["My plan (33 formulas)"]
  INV["Investments (68 formulas)"]
  CS["Cash (6 formulas)"]

  SE -->|"USD/EUR rates B41:B42"| AC
  TX -->|"manual account sums"| AC
  CA -->|"VLOOKUP type (Expense/Income)"| TX
  HM -->|"selected account E4 → col Q"| TX

  TX -->|"spending, income, taxes, saved"| HM
  AC -->|"cards, FOP, jars, credit"| HM
  CA -->|"top categories this month"| HM
  SE -->|"month, limit, FX rate & symbol"| HM
  SU -->|"still to pay B3, paid B5, above the norm Q:T, dates"| HM
  INV -->|"current portfolio value B5"| HM

  TX -->|"monthly & yearly operations"| HI
  CA -->|"expense categories list"| HI
  HM -->|"account filter B4 / E4"| HI

  TX -->|"actual payments; people: sum of the month"| SU
  TX -->|"contributions & payouts"| INV
  AC -->|"jar & account balances"| GO
  SU -->|"still to pay B3"| GO
  TX -->|"average income and spending, last 3 full months"| PN
  SU -->|"required and temporary payments"| PN
  AC -->|"money in jars"| PN
  TX -->|"cash history"| CS
  AC -->|"cash starting balance"| CS

  HM -->|"filters E3, E4, E8, E9"| CA
  TX -->|"totals per category"| CA

  TX -->|"unique months → E:F"| SE
  CA -->|"active categories → G"| SE
  AC -->|"accounts excl. jars → H"| SE
```

### Hidden "Data Buses" (Service Columns — Do Not Overwrite)

- **`Settings!E:H` (hidden columns):**
  - `E:F` — unique months from `Transactions` (feeds the month picker on `Home`);
  - `G` — active categories from `Categories` (feeds dropdowns in `Transactions`, `Rules`, and `Home`);
  - `H` — accounts from `Accounts (data)` excluding jars (feeds the account picker on `Home`).
- **`Home!E3:E18` (hidden column):**
  - `E3` — selected month (1st day of month);
  - `E4` — selected account (`"*"` = all accounts);
  - `E8:E9` — filters excluding eSupport accounts (`<>*єПідтримка*`, `<>*eSupport*`);
  - `E14:E15` — date and row index of the nearest upcoming payment from `Payments`;
  - `E17:E18` — FX rate and currency symbol of the chosen display currency (`₴`, `\$`, `€`).
- **`Payments!M:U` (hidden columns):** statement word, kind of row (1 — a person, 2 — a bill in several parts), norm, sent this month, "Above the norm" for 4 months (`Q:T`), and whether the payment counts this month (`U`).
- **`My plan!D` (hidden column):** the values in use (your own number or the one from the table).
- **`Transactions!B2, L2, M2, Q2` (4 `ARRAYFORMULA` columns):**
  - `B` — UAH amount (`amount × rate`);
  - `L` — operation type (`Expense` / `Income` / `Transfer`) via `VLOOKUP` into `Categories`;
  - `M` — month bucket (1st day of month);
  - `Q` — amount for the account currently selected on `Home` (feeds `Annual Report`).

---

## 3. Navigation Links (`#gid=`) & Dropdown Validations

```mermaid
flowchart LR
  HM["Home"]
  CS["Cash"]
  AV["Accounts"]
  TX["Transactions"]
  SU["Payments"]
  HI["Annual Report"]
  PN["My plan"]

  HM -->|"B1: Cash →"| CS
  CS -->|"D1: ← Home"| HM
  HM -->|"B10: Accounts →"| AV
  AV -->|"← Home"| HM
  AV -->|"B3: Transactions →"| TX
  HM -->|"B18, B65: Transactions →"| TX
  HM -->|"B36, B83, A38: Payments →"| SU
  HM -->|"B40: Annual Report →"| HI
  HM -->|"B103: My plan →"| PN
  PN -->|"C1: ← Home"| HM
```

**Dropdown Data Validation Sources:**
- `Settings!E2:E300` (months) → `Home!B3`
- `Settings!H2:H40` (accounts) → `Home!B4`
- `Settings!G2:G100` (active categories) → `Home!B66`, `Transactions!C`, `Rules!C`
- `Categories!A2:A60` (all categories) → `Accounts!B6`, `Cash!C8, C13:C512`
- `Accounts (data)!A2:A40` (all accounts) → `Goals!C2:C30`, `Accounts!B4`
- `Annual Report!F3:F20` (years with data) → `Annual Report!B3, D3`

---

## 4. Apps Script Automation (Background Engine)

The script lives in `src/*.gs` (21 modules) and runs on two kinds of signals: **time-based triggers** and **reactive user triggers**.

```mermaid
flowchart TD
  subgraph TIME["TIME-BASED TRIGGERS"]
    T1["Every 1 min: syncMonobank"]
    T2["Every morning (Settings time): paymentsDaily"]
    T3["1st of month at 03:00: monthlyBackup"]
  end

  subgraph REACT["REACTIVE TRIGGERS"]
    E1["onEdit (simple — no auth needed)"]
    E2["onEditInstalled (authorized)"]
    E3["onOpen / onOpenInstalled"]
  end

  T1 -->|"balances & FX (15m) + statement (1 acc/min)"| MONO_SYNC["Transactions + Accounts (data) + Settings (FX)"]
  MONO_SYNC -->|"MCC & text rules"| CAT["04_categorization.gs"]
  MONO_SYNC -->|"limit, low cash, large expense"| MAIL_URG["Urgent Email"]

  T2 -->|"required, subscriptions, invoice and taxes, goals, week"| MAIL_DAY["Daily Email report"]
  T2 -->|"sync due dates"| CAL_SYNC["Google Calendar (Finance)"]

  T3 -->|"export .xlsx (max 3 files)"| DRV_BAK["Google Drive (Finance backup)"]

  E1 -->|"category / checkboxes in Transactions"| LEARN["Save to Rules / add to Payments"]
  E1 -->|"pickers on Home B3, B4, B66"| FILTER["Filter Transactions + refresh lists & Accounts"]
  E1 -->|"entry in Cash or Accounts"| MANUAL["Write row to Transactions + recalc balance"]
  E1 -->|"currency change in Settings"| CUR["Reformat currency symbols"]

  E2 -->|"theme/mode change in Settings"| THEME["Recolor entire workbook (15_style.gs)"]
  E2 -->|"morning hour change"| RETRIG["Reset daily morning trigger"]

  E3 -->|"open spreadsheet"| INIT["Finance menu + layout upgrade + hide tech sheets"]
```

### Required Payments (`19_required.gs`)

- **Automatic status:** "Paid", "Partly" or "Not paid" from the statement. Bills and subscriptions match one charge within ±25%. People (categories "Family" and "Transfers to people") are counted by all transfers of the month; 97% of the norm counts as paid.
- **"Above the norm":** how much more was sent to a person than the amount in `Payments`. Shown per person and for 4 months on `Home` (rows 83–112). Past months use the current norm.
- **Term:** `V` "Active from" and `W` "Active until", both optional. Before it the status is "Later", after its last month "Finished".
- **Daily report:** the "Required this month" block with names, dates and the percent above the norm, no amounts. Separately, a subscription charged more than once in a month or more than 10% dearer. All of this is turned off in `Settings!B18`.
- **Work and taxes (`Settings`, rows 34–39):** an invoice on a chosen day and Ukrainian FOP group 3 deadlines (social contribution, declaration, single tax and military levy). Off by default.

---

## 5. Quick Reference: All 14 Tabs

| Tab | Visibility | Role | Manual Input | Auto-Calculated / Synced |
| :--- | :--- | :--- | :--- | :--- |
| **Getting started** | Visible | Onboarding | None (setup guide) | Hidden after connecting Monobank |
| **Home** | Visible | Main dashboard | 3 yellow pickers: month (`B3`), account (`B4`), category (`B66`) | 177 formulas + `homeFocus_` script (totals, balances, limit, top spending, next payment, required payments and "Above the norm" in rows 83–112) |
| **Transactions** | Visible | Master ledger | Category (`C`), "For all similar" (`F`), "Recurring payment" (`G`) | Monobank import + `Cash`/`Accounts` entries + 4 `ARRAYFORMULA` columns (`B, L, M, Q`) |
| **Payments** | Visible | Recurring bills | Name, amount, day, period, reminder, statement word, "Active from" / "Active until", "Done", "Cancelled" | Status, next date, "Sent" and totals `B3:B6` from `Transactions`; feeds Calendar, Email & `Home` |
| **Goals** | Visible | Save up or keep at least | Name, sum, source, start & deadline, type, alerts. Row order is the priority | Status Normal / Attention / Important; reads `Investments`, pulls balance from `Accounts (data)` and monthly bills from `Payments` |
| **My plan** | Visible | Calculator | Optional: your own numbers, a spending cut and a goal (yellow column `C`) | Column `B`: averages of the last 3 full months (all accounts), `Payments`, jars; shows what is left per month and how many months a goal takes |
| **Investments** | Visible | Portfolio tracker | Asset type, current market value (if different) | Pulls contributions & payouts from `Transactions`, feeds total (`B5`) to `Home` |
| **Accounts** | Visible | Balance view + manual entry | Manual transaction form + starting balances for manual accounts | Rebuilt by `accountsView_` script from `Accounts (data)` |
| **Cash** | Visible | Fast cash log | Top form (amount, currency ₴/$/€, category, note, "Income", "Save") or rows below | `cashEdited_` mirrors every row into `Transactions`; formulas compute running balance |
| **Annual Report** | Visible | 2-year comparison | Pick 2 years (`B3`, `D3`) | 74 formulas pulling from `Transactions` (`O`), `Categories`, and `Home` account filter |
| **Settings** | Visible | Control panel | Limit, alert thresholds, language, currency, theme & colors, invoice and FOP taxes | USD/EUR rates from Monobank + hidden `E:H` reference lists for the whole workbook |
| **Accounts (data)** | Hidden | Balance engine | Starting balance for manual accounts (`J`) | Balances & credit limits from Monobank + UAH conversion using `Settings` FX rates |
| **Categories** | Hidden | Category master | Category list, type, visibility | 139 formulas computing monthly totals per category for the active `Home` filters |
| **Rules** | Hidden | Auto-categorizer | "Description contains / MCC → category" rules | Automatically appended when "For all similar" is checked in `Transactions` |


## Rules for agents
Calculated cells belong to the script: once a day it compares them with the code and restores broken formulas; inputs are never changed. An agent that sees only cells fills the yellow ones: on Goals these are A, B, C, G, H, L (`Save up` / `Keep at least`) and M (`Right away` / `In the report` / `Calendar` / `Off`). Do not touch D–F, I–K, N, O, Accounts (data), the Monobank operations or the service columns of Settings.
