---
name: invoices-bills
description: Use for sales invoices, supplier bills, items and expense claims: find, explain, draft or update a draft, submit for approval. Trigger: invoice, bill, receivable, payable, line item, expense claim, receipt.
---

# invoices-bills

Drafts only. Approval and posting belong to a person in CadraBooks.

## Tools
`list_invoices`, `get_invoice`, `create_invoice`, `update_invoice`, `submit_invoice`, `list_bills`, `get_bill`, `create_bill`, `update_bill`, `submit_bill`, `list_items`, `get_item`, `get_contact`, `list_tax_rates`, `list_expense_claims`, `get_expense_claim`, `create_expense_claim`, `add_expense_claim_line`, `update_expense_claim_line`, `remove_expense_claim_line`, `submit_expense_claim`, `read_expense_receipt`, `get_expense_settings`. Load deferred tools with get_tool_info, then call_tool.

## Steps
1. Resolve the contact with get_contact so defaults (account, tax rate, due terms) apply.
2. Take item prices and tax from list_items and list_tax_rates, not memory.
3. create_invoice or create_bill builds a draft; update_invoice or update_bill edits a draft only.
4. Show the totals the tool returned and the draft link.
5. submit_invoice, submit_bill and submit_expense_claim are confirm tools: ask, then call.
6. Expense claims: one per claimant per month; read_expense_receipt suggests fields, confirm empty or flagged ones with the person before add_expense_claim_line.

## Hard musts
- Never approve, post, void or send.
- Amounts are decimal strings in the document currency.
- Confirm tools (in-app): the result is a needs_confirm card that stays open until the person taps it; nothing changes before. Over MCP the call returns the operation's own result; a recode plan is approved by link in CadraBooks.

Cases and result wording: references/cases.md, references/facts.md.
