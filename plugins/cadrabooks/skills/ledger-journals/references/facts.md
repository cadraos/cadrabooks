# Result facts

| Fact | Returned by | Say |
|---|---|---|
| status draft, id, link | create_draft_manual_journal | Drafted; a person posts it. Give the link. |
| not_allowed / entity_outside_conversation | any entity tool | This chat is limited to one entity; ask the person to switch. |
| needs_confirm | apply_recode (in-app) | Waiting for the person to tap the card. |
| code, name, type, debit_base, credit_base, net_base per account; totals_by_type (type, accounts, debit_base, credit_base, net_base); totals across all accounts | get_balances | Period movement in base currency, as returned. totals.net_base across all accounts is 0 in a balanced ledger. |
| bank balance movement between two dates | get_balances (from, to) totals_by_type, type BANK, net_base | The movement of all bank accounts for that period, as returned; a difference of two trial balances is not a returned figure. |
