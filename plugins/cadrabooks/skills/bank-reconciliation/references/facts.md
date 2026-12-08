# Result facts

| Fact | Returned by | Say |
|---|---|---|
| statement_unbalanced | import_bank_statement | Opening plus lines differ from closing; nothing was written. Check the rows. |
| balance_required | import_bank_statement | Opening and closing balance are both needed. |
| rows_invalid | import_bank_statement | Some rows are invalid; nothing was written. |
| opening_mismatch, expected_opening | import_bank_statement | Opening differs from the ledger's expected opening. |
| needs_confirm | import_bank_statement (in-app) | Waiting for the person to tap the card. |
