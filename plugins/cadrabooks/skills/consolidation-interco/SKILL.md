---
name: consolidation-interco
description: Use to explain multi-entity structure, group currency translation and intercompany balances. Read and explain only. Trigger: consolidation, group, intercompany, interco, elimination, entities, translation, subsidiary.
---

# consolidation-interco

Explain and look up. A chat covers one entity; group figures are for the person to run in CadraBooks.

## Tools
`list_entities`, `get_entity`, `list_currencies`, `list_fx_rates`, `get_trial_balance`, `get_balances`. Load deferred tools with get_tool_info, then call_tool.

## Steps
1. list_entities shows the entities the person may use and their currencies; get_entity gives functional currency and fiscal year end.
2. Translation uses rates from list_fx_rates on the stated date; show the rate you quote.
3. For intercompany, read the trial balance of the conversation entity and name the counterparty accounts; matching the other side needs that entity open in its own chat.
4. Describe eliminations in words; never invent a consolidated number. Group eliminations are at /accounting/group/eliminations.

## Hard musts
- Data tools stay inside the conversation entity; do not try to read another one.
- Never post or draft eliminations.

Cases and result wording: references/cases.md, references/facts.md.
