# Result facts

| Fact | Returned by | Say |
|---|---|---|
| statement_unbalanced | import_bank_statement | Opening plus lines differ from closing; nothing was written. Check the rows. |
| balance_required | import_bank_statement | Opening and closing balance are both needed. |
| rows_invalid | import_bank_statement | Some rows are invalid; nothing was written. |
| opening_mismatch, expected_opening | import_bank_statement | Opening differs from the ledger's expected opening. |
| needs_confirm | import_bank_statement (in-app) | Waiting for the person to tap the card. |
| derived figures (sum, difference, subtotal) | run_tools_script return value | A figure the script computes and returns is a returned figure; arithmetic written only in the reply is not. Adding decimals in JavaScript can return 0.30000000000000004; Number(x.toFixed(2)) returns 0.3. |
