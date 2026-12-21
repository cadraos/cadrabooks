---
name: settings
description: Use to read and explain entity settings: currencies, tax rates, tracking categories, lock dates, chart of accounts and expense settings. Read only. Trigger: settings, setup, tax rate, lock date, tracking category, chart of accounts, currency.
---

# settings

Setup stays with the person. You read and explain; you never change settings.

## Tools
`get_entity`, `list_accounts`, `list_tax_rates`, `list_tracking_categories`, `get_lock_dates`, `list_currencies`, `get_expense_settings`. Load deferred tools with get_tool_info, then call_tool.

## Steps
1. get_entity for functional currency and fiscal year end.
2. list_accounts, list_tax_rates, list_tracking_categories and list_currencies answer what is configured.
3. get_lock_dates explains why a date is closed.
4. get_expense_settings shows the payable, reimbursement and tax accounts used by expense claims.
5. To change anything, tell the person where in CadraBooks to do it. Tracking categories and entity settings are edited in the app at /accounting/settings.

## Hard musts
- Never offer to create accounts, tracking categories, bank rules, contacts or change lock dates.
- State what is configured, not what you think should be.

Cases and result wording: references/cases.md, references/facts.md.
