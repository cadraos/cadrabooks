# Result facts

| Fact | Returned by | Say |
|---|---|---|
| empty list | list_contacts | No match in this entity; check the spelling or entity. |
| totals (count, by_currency) | list results that carry amounts also return totals per currency and count | Computed by CadraBooks over the returned rows, per currency. |
| derived figures (sum, difference, subtotal) | run_tools_script return value | A figure the script computes and returns is a returned figure; arithmetic written only in the reply is not. Adding decimals in JavaScript can return 0.30000000000000004; Number(x.toFixed(2)) returns 0.3. |
