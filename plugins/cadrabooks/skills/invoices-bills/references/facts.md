# Result facts

| Fact | Returned by | Say |
|---|---|---|
| status draft, id, link | create_invoice, create_bill, create_expense_claim | Drafted; give the link. |
| needs_confirm | submit_invoice, submit_bill, submit_expense_claim (in-app) | Waiting for the person to tap the card. |
| totals (count, by_currency) | list results that carry amounts also return totals per currency and count | Computed by CadraBooks over the returned rows, per currency. |
| derived figures (sum, difference, subtotal) | run_tools_script return value | A figure the script computes and returns is a returned figure; arithmetic written only in the reply is not. Adding decimals in JavaScript can return 0.30000000000000004; Number(x.toFixed(2)) returns 0.3. |
