---
name: bank-reconciliation
description: Use for bank accounts, importing a bank statement, and matching statement lines to ledger lines. Trigger: bank, statement, reconcile, unreconciled, match, import statement, bank feed.
---

# bank-reconciliation

Lines never post to the ledger from here. You suggest; the person reconciles.

## Tools
`list_bank_accounts`, `get_reconcile_summary`, `list_reconcile_candidates`, `suggest_bank_matches`, `import_bank_statement`. Load deferred tools with get_tool_info, then call_tool.

## Steps
1. list_bank_accounts to get the bank account id.
2. get_reconcile_summary: statement balance against the CadraBooks balance and what is unreconciled.
3. suggest_bank_matches proposes a ledger match per statement line; list_reconcile_candidates searches by text, amount or date.
4. Importing: both opening and closing balance are required; call import_bank_statement only after the person confirms the rows. A statement file the person sends goes through import_bank_statement; its card carries expected_opening (previous statement's closing on that bank account) and opening_mismatch when the file's opening differs.
5. Report imported, skipped and error counts exactly as returned.

## Hard musts
- Import is all-or-nothing; never retry with altered numbers to force it through.
- Suggestions are suggestions; say how sure and why.
- Confirm tools (in-app): the result is a needs_confirm card that stays open until the person taps it; nothing changes before. Over MCP the call returns the operation's own result; a recode plan is approved by link in CadraBooks.

Cases and result wording: references/cases.md, references/facts.md.
