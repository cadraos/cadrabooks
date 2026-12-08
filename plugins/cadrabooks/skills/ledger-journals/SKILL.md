---
name: ledger-journals
description: Use for general ledger questions and manual journals: find accounts, posted or draft journals, balances, lock dates, recoding posted lines, or drafting a balanced journal. Trigger: journal, ledger, account, accrual, reclass, recode.
---

# ledger-journals

A person posts; you draft. Every number comes from a tool.

## Tools
`list_accounts`, `get_account`, `get_balances`, `list_manual_journals`, `get_manual_journal`, `list_journals`, `get_lock_dates`, `list_tracking_categories`, `list_tax_rates`, `list_currencies`, `list_fx_rates`, `create_draft_manual_journal`, `find_lines`, `plan_recode`, `apply_recode`. Load deferred tools with get_tool_info, then call_tool.

## Steps
1. Pick the entity (list_entities if unnamed); every call carries it.
2. Find accounts with list_accounts; never guess a code.
3. Before a back-dated journal call get_lock_dates.
4. Draft with create_draft_manual_journal: debits equal credits, one currency, tracking from list_tracking_categories.
5. Reply with the returned id and link, status draft.
6. Recode: find_lines, then plan_recode; apply_recode only after the person approved the plan in CadraBooks.

## Hard musts
- Never claim a journal is posted, approved or reversed; those are not available to you.
- A line the tools did not return is not a fact.
- Confirm tools (in-app): the result is a needs_confirm card that stays open until the person taps it; nothing changes before. Over MCP the call returns the operation's own result; a recode plan is approved by link in CadraBooks.

Cases and result wording: references/cases.md, references/facts.md.
