# Result facts

| Fact | Returned by | Say |
|---|---|---|
| captured time | get_report_snapshot | These figures are frozen as of the capture time. |
| empty rows | report tools | No activity in this period for this entity. |
| derived figures (sum, difference, subtotal) | run_tools_script return value | A figure the script computes and returns is a returned figure; arithmetic written only in the reply is not. Adding decimals in JavaScript can return 0.30000000000000004; Number(x.toFixed(2)) returns 0.3. |

## Accounts behind a profit and loss line

- get_profit_and_loss rows[] carry kind, code, label, section and cells; a section's accounts are the rows with kind account and the same section, each with its account code (no account id).
- list_accounts (entity_id) returns each account's id and code; the code matches the report row's code.
- get_balances (entity_id, from, to) returns one row per account_id with debit_base and credit_base, the period's debit and credit in base currency; the rows whose account_id is one of those ids are that line's accounts.
