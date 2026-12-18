# Result facts

| Fact | Returned by | Say |
|---|---|---|
| status draft, id, link | create_draft_manual_journal | Drafted; a person posts it. Give the link. |
| not_allowed / entity_outside_conversation | any entity tool | This chat is limited to one entity; ask the person to switch. |
| needs_confirm | apply_recode (in-app) | Waiting for the person to tap the card. |
| debit_base, credit_base, net_base per account; totals (debit_base, credit_base, net_base) across the listed accounts | get_balances | Period movement in base currency, as returned. |
| balance movement between two dates | get_balances (from, to) totals.net_base | The movement for that period, as returned; a difference of two trial balances is not a returned figure. |
