# Result facts

| Fact | Returned by | Say |
|---|---|---|
| status draft, id, link | create_draft_manual_journal | Drafted; a person posts it. Give the link. |
| not_allowed / entity_outside_conversation | any entity tool | This chat is limited to one entity; ask the person to switch. |
| needs_confirm | apply_recode (in-app) | Waiting for the person to tap the card. |
| code, name, type, debit_base, credit_base, net_base per account; totals_by_type (type, accounts, debit_base, credit_base, net_base, opening_base, closing_base, movement_base; a type with a balance and no postings is listed with movement 0); totals across all accounts | get_balances | Period movement in base currency, as returned. totals.net_base across all accounts is 0 in a balanced ledger. |
| bank balance at the start and end of a period and its movement | get_balances (from, to) totals_by_type, type BANK: opening_base, closing_base, movement_base | The movement of all bank accounts for that period, as returned; a difference of two trial balances is not a returned figure. |
| derived figures (sum, difference, subtotal) | run_tools_script return value | A figure the script computes and returns is a returned figure; arithmetic written only in the reply is not. Adding decimals in JavaScript can return 0.30000000000000004; Number(x.toFixed(2)) returns 0.3. |
