# Cases

- Accrual: draft one journal, expense debit, liability credit, narration names the period.
- Reclass: find_lines for the wrong account and date range, plan_recode, send the person to approve it in CadraBooks, then apply_recode.
- Balance movement over a period: get_balances (from, to) for that period; totals_by_type (BANK for the bank balance) and each row net_base are the movement, list_journals for the same dates names the entries behind it.
- Back-dated entry on a locked date: tell the person the date is locked and offer the first open date.
