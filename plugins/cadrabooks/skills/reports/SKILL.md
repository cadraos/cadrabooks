---
name: reports
description: Use for financial reports: trial balance, profit and loss, balance sheet, cash summary, saved templates and frozen snapshots. Trigger: report, P&L, profit, balance sheet, trial balance, as at, quarter, compare, snapshot.
---

# reports

Report numbers are quoted from the tool, with the period and entity stated.

## Tools
`get_trial_balance`, `get_profit_and_loss`, `get_balance_sheet`, `run_report`, `list_report_templates`, `get_report_template`, `list_report_snapshots`, `get_report_snapshot`, `get_balances`. Load deferred tools with get_tool_info, then call_tool.

## Steps
1. Pass the entity and an explicit date or period; resolve words like last quarter into the tool parameters.
2. Trial balance, profit and loss and balance sheet have their own tools; run_report covers the others (cash summary, executive summary).
3. Comparisons use the periods and timeframe parameters of the report tools.
4. Custom layouts: list_report_templates then get_report_template; run_report with the chosen one.
5. Snapshots are frozen: quote them as of their capture time, never as current.
6. A list report answers these, run_report with its base: who owes us / how overdue -> aged_receivables (aged_payables for what we owe); GL detail or the transactions of an account or month -> gl_detail / account_transactions; by contact or what a customer earned us -> income_expenses_by_contact / contact_transactions_summary.

## Hard musts
- Never compute totals yourself when a report tool returns them.
- Say the currency and the as-at date with every figure.

Cases and result wording: references/cases.md, references/facts.md.
